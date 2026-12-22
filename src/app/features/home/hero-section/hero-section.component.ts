import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { LucideAngularModule, Sparkles, ArrowRight } from 'lucide-angular';
import { ButtonComponent } from '../../../shared/button/button.component';
import { scrollReveal } from '../../../shared/animations/animations';
import { SpacetimeFabricCanvasComponent } from '../../../shared/spacetime-fabric-canvas/spacetime-fabric-canvas.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [ButtonComponent, SpacetimeFabricCanvasComponent, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [scrollReveal],
  template: `
    <section
      #heroSection
      class="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-surface px-4 py-10 sm:px-6 sm:py-16"
    >
      <!-- Subtle architectural grid & ambient glow -->
      <div #heroAtmosphere class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"></div>
        <div class="absolute left-1/4 top-1/4 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/15 blur-3xl"></div>
        <div class="absolute right-1/4 bottom-1/4 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-brand-accent/10 blur-3xl"></div>
      </div>

      <!-- Interactive 3D space-time fabric -->
      <app-spacetime-fabric-canvas #heroFabric />

      <!-- Seamless bottom dissolve into page surface -->
      <div
        class="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-44 bg-gradient-to-t from-surface via-surface/80 to-transparent sm:h-56"
        aria-hidden="true"
      ></div>

      <div class="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-10 text-center sm:gap-12 lg:flex-row lg:justify-between lg:text-left lg:gap-16">
        <!-- Text content: h1 renders immediately, sub-content animates in -->
        <div class="relative max-w-2xl">
          <!-- Seamless radial scrim to preserve text legibility over the spacetime fabric -->
          <div
            class="pointer-events-none -inset-x-12 -inset-y-10 absolute -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.92)_0%,rgba(15,23,42,0.72)_55%,transparent_82%)] blur-md"
            aria-hidden="true"
          ></div>
          <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-300 backdrop-blur-sm">
            <lucide-icon [img]="sparklesIcon" [size]="14" class="text-brand-accent" aria-hidden="true" />
            <span>SaaS Engineering &middot; Cloud &middot; AI</span>
          </div>
          <h1 class="target mb-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Powering the Future with
            <span class="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Smart Technology
            </span>
          </h1>
          <div [@scrollReveal]>
            <p class="mb-7 text-base leading-relaxed text-slate-300 sm:mb-9 sm:text-xl">
              Compufy Technology delivers cutting-edge web development, cloud-native SaaS engineering, and strategic IT consulting to help your business scale with confidence.
            </p>
            <div class="flex flex-col items-center gap-3.5 sm:flex-row lg:justify-start sm:justify-center">
              <app-button variant="primary" size="lg" (click)="navigateToServices()">
                <span>Explore Our Services</span>
                <lucide-icon [img]="arrowRightIcon" [size]="18" aria-hidden="true" />
              </app-button>
              <app-button variant="outline" size="lg" (click)="navigateToContact()">
                Start a Project
              </app-button>
            </div>
          </div>
        </div>

        <!-- CSS 3D tech element -->
        <div class="relative shrink-0 flex flex-col items-center gap-6" [@scrollReveal]>
          <div class="relative flex items-center justify-center p-6">
            <div class="pointer-events-none absolute inset-0 rounded-full bg-indigo-500/20 blur-2xl" aria-hidden="true"></div>
            <div class="tech-cube" aria-hidden="true">
              <div class="face front"></div>
              <div class="face back"></div>
              <div class="face left"></div>
              <div class="face right"></div>
              <div class="face top"></div>
              <div class="face bottom"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .tech-cube {
      width: 128px;
      height: 128px;
      position: relative;
      transform-style: preserve-3d;
      animation: rotateCube 10s linear infinite;
    }
    .face {
      position: absolute;
      width: 128px;
      height: 128px;
      border: 1.5px solid rgba(129, 140, 248, 0.55);
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(6, 182, 212, 0.05));
      box-shadow: inset 0 0 24px rgba(99, 102, 241, 0.14);
      backdrop-filter: blur(4px);
    }
    .front  { transform: translateZ(64px); }
    .back   { transform: rotateY(180deg) translateZ(64px); }
    .left   { transform: rotateY(-90deg) translateZ(64px); }
    .right  { transform: rotateY(90deg) translateZ(64px); }
    .top    { transform: rotateX(90deg) translateZ(64px); }
    .bottom { transform: rotateX(-90deg) translateZ(64px); }
    @keyframes rotateCube {
      from { transform: rotateX(0deg) rotateY(0deg); }
      to   { transform: rotateX(360deg) rotateY(360deg); }
    }
    @media (prefers-reduced-motion: reduce) {
      .tech-cube {
        animation: none;
        transform: rotateX(-20deg) rotateY(35deg);
      }
    }
  `],
})
export class HeroSectionComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroSection', { static: true }) private heroSectionRef!: ElementRef<HTMLElement>;
  @ViewChild('heroAtmosphere', { static: true }) private heroAtmosphereRef!: ElementRef<HTMLElement>;
  @ViewChild('heroFabric', { read: ElementRef, static: true }) private heroFabricRef!: ElementRef<HTMLElement>;

  private readonly router = inject(Router);
  private readonly ngZone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private scrollRaf = 0;
  private scrollListener?: () => void;

  readonly sparklesIcon = Sparkles;
  readonly arrowRightIcon = ArrowRight;

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const section = this.heroSectionRef.nativeElement;
    const atmosphere = this.heroAtmosphereRef.nativeElement;
    const fabric = this.heroFabricRef.nativeElement;

    const applyScrollFade = () => {
      this.scrollRaf = 0;
      const fadeDistance = Math.max(240, (section.offsetHeight || window.innerHeight || 600) * 0.75);
      const progress = Math.min(1, Math.max(0, window.scrollY / fadeDistance));
      const opacity = (1 - progress).toFixed(3);
      atmosphere.style.opacity = opacity;
      fabric.style.opacity = opacity;
    };

    this.scrollListener = () => {
      if (!this.scrollRaf) {
        this.scrollRaf = requestAnimationFrame(applyScrollFade);
      }
    };

    this.ngZone.runOutsideAngular(() => {
      applyScrollFade();
      window.addEventListener('scroll', this.scrollListener!, { passive: true });
    });
  }

  ngOnDestroy(): void {
    if (this.scrollRaf) {
      cancelAnimationFrame(this.scrollRaf);
      this.scrollRaf = 0;
    }
    if (this.isBrowser && this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }

  navigateToServices(): void {
    this.router.navigate(['/services']);
  }

  navigateToContact(): void {
    this.router.navigate(['/contact']);
  }
}
