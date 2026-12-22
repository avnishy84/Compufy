import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  PLATFORM_ID,
  NgZone,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Ripple {
  x: number;
  z: number;
  startTime: number;
  amplitude: number;
  speed: number;
}

interface ProjectedPoint {
  sx: number;
  sy: number;
  scale: number;
  alpha: number;
  energy: number;
  visible: boolean;
}

/**
 * Interactive 3D perspective space-time fabric rendered on a full-bleed HTML5 canvas.
 * Responds to pointer movement with a real-time gravitational well + geodesic curvature
 * and emits expanding gravitational wave ripples on pointer click/tap.
 */
@Component({
  selector: 'app-spacetime-fabric-canvas',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
  `],
  template: `
    <canvas
      #canvas
      class="pointer-events-none block h-full w-full"
      aria-hidden="true"
    ></canvas>
  `,
})
export class SpacetimeFabricCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  private ctx: CanvasRenderingContext2D | null = null;
  private hostEl: HTMLElement | null = null;
  private eventTarget: HTMLElement | null = null;
  private ro?: ResizeObserver;
  private io?: IntersectionObserver;
  private animId = 0;
  private isVisible = true;
  private reducedMotion = false;

  private width = 0;
  private height = 0;
  private dpr = 1;

  // Grid resolution and world geometry (near-square 3D world cells)
  private readonly COLS = 96;
  private readonly ROWS = 48;
  private readonly Z_NEAR = 210;
  private readonly Z_FAR = 1450;
  private gridPoints: ProjectedPoint[] = [];

  // Pointer & camera inertia state
  private pointerActive = false;
  private pointerClientX = 0;
  private pointerClientY = 0;
  private smoothNormX = 0;
  private smoothNormY = 0;
  private smoothWellX = 0;
  private smoothWellZ = 650;
  private wellStrength = 0;
  private targetWellStrength = 0;

  private ripples: Ripple[] = [];
  private startTimeMs = 0;

  private readonly onPointerMove = (e: PointerEvent): void => {
    this.pointerClientX = e.clientX;
    this.pointerClientY = e.clientY;
    this.pointerActive = true;
  };

  private readonly onPointerLeave = (): void => {
    this.pointerActive = false;
    this.targetWellStrength = 0;
  };

  private readonly onPointerDown = (e: PointerEvent): void => {
    if (!this.hostEl || !this.width || !this.height) return;
    const rect = this.hostEl.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    const world = this.screenToFabricPlane(localX, localY, true);
    const nowSec = (performance.now() - this.startTimeMs) / 1000;

    if (this.ripples.length >= 6) {
      this.ripples.shift();
    }
    this.ripples.push({
      x: world.wx,
      z: world.wz,
      startTime: nowSec,
      amplitude: 54,
      speed: 720,
    });
  };

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    this.hostEl = canvas.parentElement;
    this.eventTarget = this.hostEl?.parentElement ?? this.hostEl;
    if (!this.ctx || !this.hostEl || !this.eventTarget) return;

    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    this.startTimeMs = performance.now();
    this.gridPoints = Array.from({ length: this.COLS * this.ROWS }, () => ({
      sx: 0,
      sy: 0,
      scale: 0,
      alpha: 0,
      energy: 0,
      visible: false,
    }));

    this.ngZone.runOutsideAngular(() => {
      this.updateCanvasSize();

      this.ro = new ResizeObserver(() => this.updateCanvasSize());
      this.ro.observe(this.hostEl!);

      if (typeof IntersectionObserver !== 'undefined') {
        this.io = new IntersectionObserver(
          entries => {
            const wasVisible = this.isVisible;
            this.isVisible = entries[0]?.isIntersecting ?? true;
            if (this.isVisible && !wasVisible && !this.reducedMotion && !this.animId) {
              this.animId = requestAnimationFrame(this.animate);
            }
          },
          { threshold: 0.01 }
        );
        this.io.observe(this.hostEl!);
      }

      this.eventTarget!.addEventListener('pointermove', this.onPointerMove, { passive: true });
      this.eventTarget!.addEventListener('pointerleave', this.onPointerLeave, { passive: true });
      this.eventTarget!.addEventListener('pointerdown', this.onPointerDown, { passive: true });

      if (this.reducedMotion) {
        this.renderFrame(0);
      } else {
        this.animId = requestAnimationFrame(this.animate);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = 0;
    }
    this.ro?.disconnect();
    this.io?.disconnect();
    if (this.eventTarget) {
      this.eventTarget.removeEventListener('pointermove', this.onPointerMove);
      this.eventTarget.removeEventListener('pointerleave', this.onPointerLeave);
      this.eventTarget.removeEventListener('pointerdown', this.onPointerDown);
    }
  }

  private updateCanvasSize(): void {
    if (!this.hostEl) return;
    const canvas = this.canvasRef.nativeElement;
    const rect = this.hostEl.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    if (!this.width || !this.height) return;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(this.width * this.dpr);
    canvas.height = Math.round(this.height * this.dpr);

    if (this.reducedMotion) {
      this.renderFrame(0);
    }
  }

  private getCameraMetrics(): {
    fov: number;
    camHeight: number;
    horizonY: number;
    camOffsetX: number;
    worldHalfWidth: number;
  } {
    const fov = Math.max(460, Math.min(680, this.height * 0.68));
    const camHeight = Math.max(190, Math.min(265, this.height * 0.27));
    const horizonY = this.height * 0.46 - this.smoothNormY * 14;
    const camOffsetX = -this.smoothNormX * 48;
    const worldHalfWidth = Math.max(1050, this.width * 0.8);
    return { fov, camHeight, horizonY, camOffsetX, worldHalfWidth };
  }

  private screenToFabricPlane(
    localX: number,
    localY: number,
    clampAboveHorizon: boolean
  ): { wx: number; wz: number; inFabric: boolean } {
    const { fov, camHeight, horizonY, camOffsetX } = this.getCameraMetrics();
    const minSy = horizonY + 18;
    const inFabric = localY > minSy;
    const effectiveY = clampAboveHorizon ? Math.max(localY, horizonY + 45) : Math.max(localY, minSy);

    const wz = Math.max(this.Z_NEAR, Math.min(this.Z_FAR, (fov * camHeight) / (effectiveY - horizonY)));
    const wx = ((localX - this.width * 0.5) * wz) / fov - camOffsetX;
    return { wx, wz, inFabric };
  }

  private readonly animate = (now: number): void => {
    if (!this.isVisible) {
      this.animId = 0;
      return;
    }
    this.animId = requestAnimationFrame(this.animate);
    const t = (now - this.startTimeMs) / 1000;
    this.updatePointerPhysics();
    this.renderFrame(t);
  };

  private updatePointerPhysics(): void {
    if (!this.hostEl || !this.width || !this.height) return;

    let targetNx = 0;
    let targetNy = 0;

    if (this.pointerActive) {
      const rect = this.hostEl.getBoundingClientRect();
      const localX = this.pointerClientX - rect.left;
      const localY = this.pointerClientY - rect.top;

      targetNx = Math.max(-1, Math.min(1, (localX / this.width - 0.5) * 2));
      targetNy = Math.max(-1, Math.min(1, (localY / this.height - 0.5) * 2));

      const mapped = this.screenToFabricPlane(localX, localY, true);
      this.smoothWellX += (mapped.wx - this.smoothWellX) * 0.14;
      this.smoothWellZ += (mapped.wz - this.smoothWellZ) * 0.14;
      this.targetWellStrength = mapped.inFabric ? 1 : 0.35;
    }

    this.smoothNormX += (targetNx - this.smoothNormX) * 0.08;
    this.smoothNormY += (targetNy - this.smoothNormY) * 0.08;
    this.wellStrength += (this.targetWellStrength - this.wellStrength) * 0.09;
  }

  private renderFrame(t: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.width || !this.height) return;

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    // Prune expired ripples
    this.ripples = this.ripples.filter(r => t - r.startTime < 4.5);

    const { fov, camHeight, horizonY, camOffsetX, worldHalfWidth } = this.getCameraMetrics();
    const wellRadiusSq2 = 2 * 250 * 250;
    const rippleBandSq2 = 2 * 105 * 105;

    // 1. Project all spacetime fabric vertices
    for (let r = 0; r < this.ROWS; r++) {
      // Linear z distribution produces true 3D perspective foreshortening
      const rowT = r / (this.ROWS - 1);
      const wzBase = this.Z_FAR - rowT * (this.Z_FAR - this.Z_NEAR);
      const depthNorm = rowT; // 0 far -> 1 near

      // Soft horizon fade-in + subtle resting visibility (brightens on interaction)
      const horizonFade = Math.min(1, rowT / 0.22);
      const depthAlpha = horizonFade * (0.14 + 0.30 * Math.pow(depthNorm, 0.75));

      for (let c = 0; c < this.COLS; c++) {
        const u = (c / (this.COLS - 1)) * 2 - 1; // -1..1
        let wx = u * worldHalfWidth;
        let wz = wzBase;

        // Ambient spacetime waves (gentle rolling hills & troughs)
        let wy =
          camHeight +
          Math.sin(wx * 0.0028 + t * 0.42) * 24 +
          Math.cos(wz * 0.0038 - t * 0.31) * 20 +
          Math.sin((wx - wz) * 0.0019 + t * 0.24) * 14;

        let energy = 0;

        // Interactive cursor gravity well (vertical dip + radial spacetime pinch)
        if (this.wellStrength > 0.01) {
          const dx = wx - this.smoothWellX;
          const dz = wz - this.smoothWellZ;
          const distSq = dx * dx + dz * dz;
          const influence = Math.exp(-distSq / wellRadiusSq2) * this.wellStrength;

          if (influence > 0.005) {
            wy += influence * 140;
            wx -= dx * influence * 0.18;
            wz -= dz * influence * 0.18;
            energy = Math.max(energy, influence);
          }
        }

        // Expanding gravitational wave ripples from click/tap
        for (let k = 0; k < this.ripples.length; k++) {
          const ripple = this.ripples[k];
          const elapsed = t - ripple.startTime;
          if (elapsed < 0) continue;

          const ringRadius = elapsed * ripple.speed;
          const dist = Math.hypot(wx - ripple.x, wz - ripple.z);
          const delta = dist - ringRadius;
          const band = Math.exp(-(delta * delta) / rippleBandSq2);
          const decay = Math.exp(-elapsed * 0.85);

          if (band * decay > 0.01) {
            wy += Math.sin(delta * 0.04) * band * decay * ripple.amplitude;
            energy = Math.max(energy, band * decay * 1.1);
          }
        }

        const idx = r * this.COLS + c;
        const p = this.gridPoints[idx];

        if (wz <= 20) {
          p.visible = false;
          continue;
        }

        const scale = fov / wz;
        const sx = this.width * 0.5 + (wx + camOffsetX) * scale;
        const sy = horizonY + wy * scale;

        // Lateral & bottom edge fades so the sheet dissolves softly into the dark background
        const edgeFade = Math.max(0, 1 - Math.pow(Math.max(0, (Math.abs(u) - 0.72) / 0.28), 1.6));
        const yNorm = this.height > 0 ? sy / this.height : 0;
        const bottomFade = Math.max(0, 1 - Math.pow(Math.max(0, (yNorm - 0.56) / 0.41), 1.8));
        const alpha = depthAlpha * edgeFade * bottomFade;

        p.sx = sx;
        p.sy = sy;
        p.scale = scale;
        p.alpha = Math.min(0.95, alpha + energy * 0.55 * bottomFade);
        p.energy = Math.min(1, energy * bottomFade);
        p.visible = sx > -20 && sx < this.width + 20 && sy > horizonY - 40 && sy < this.height + 20;
      }
    }

    // 2. Draw subtle geodesic mesh lines only where spacetime is warped (gravity well / ripples)
    ctx.lineWidth = 0.85;
    for (let r = 0; r < this.ROWS; r++) {
      for (let c = 0; c < this.COLS; c++) {
        const idx = r * this.COLS + c;
        const p = this.gridPoints[idx];
        if (!p.visible || p.energy < 0.06) continue;

        if (c + 1 < this.COLS) {
          const right = this.gridPoints[idx + 1];
          if (right.visible) {
            const lineEnergy = Math.min(p.energy, right.energy);
            if (lineEnergy > 0.06) {
              ctx.strokeStyle = `rgba(56, 189, 248, ${(lineEnergy * 0.34).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(p.sx, p.sy);
              ctx.lineTo(right.sx, right.sy);
              ctx.stroke();
            }
          }
        }

        if (r + 1 < this.ROWS) {
          const down = this.gridPoints[idx + this.COLS];
          if (down.visible) {
            const lineEnergy = Math.min(p.energy, down.energy);
            if (lineEnergy > 0.06) {
              ctx.strokeStyle = `rgba(129, 140, 248, ${(lineEnergy * 0.30).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(p.sx, p.sy);
              ctx.lineTo(down.sx, down.sy);
              ctx.stroke();
            }
          }
        }
      }
    }

    // 3. Draw space-time fabric vertices (dots)
    for (let i = 0; i < this.gridPoints.length; i++) {
      const p = this.gridPoints[i];
      if (!p.visible || p.alpha < 0.02) continue;

      const dotRadius = Math.max(0.6, Math.min(1.8, 0.55 + p.scale * 0.38 + p.energy * 0.85));

      if (p.energy > 0.12) {
        // Interpolate from cool slate-white to brand cyan/indigo under spacetime warp
        const e = Math.min(1, p.energy);
        const red = Math.round(203 - e * 147);   // 203 -> 56
        const green = Math.round(213 - e * 24);  // 213 -> 189
        const blue = Math.round(225 + e * 23);   // 225 -> 248
        ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${p.alpha.toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(203, 213, 225, ${p.alpha.toFixed(3)})`;
      }

      ctx.beginPath();
      ctx.arc(p.sx, p.sy, dotRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
