import { Component, PLATFORM_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpacetimeFabricCanvasComponent } from './spacetime-fabric-canvas.component';

@Component({
  standalone: true,
  imports: [SpacetimeFabricCanvasComponent],
  template: `
    <div style="position: relative; width: 800px; height: 600px;">
      <app-spacetime-fabric-canvas />
    </div>
  `,
})
class TestHostComponent {}

describe('SpacetimeFabricCanvasComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let container: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    container = fixture.nativeElement.querySelector('div') as HTMLElement;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should render an accessible hidden canvas inside the host container', () => {
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    expect(canvas).toBeTruthy();
    expect(canvas.getAttribute('aria-hidden')).toBe('true');
    expect(canvas.width).toBeGreaterThan(0);
    expect(canvas.height).toBeGreaterThan(0);
  });

  it('should handle pointermove, pointerdown, and pointerleave events cleanly', () => {
    const fabricDebug = fixture.debugElement.children[0].children[0];
    const fabricComp = fabricDebug.componentInstance as SpacetimeFabricCanvasComponent;

    container.dispatchEvent(new PointerEvent('pointermove', { clientX: 400, clientY: 420 }));
    container.dispatchEvent(new PointerEvent('pointerdown', { clientX: 400, clientY: 420 }));
    const ripples = (fabricComp as unknown as { ripples: unknown[] }).ripples;
    expect(ripples.length).toBe(1);

    container.dispatchEvent(new PointerEvent('pointerleave'));
    expect((fabricComp as unknown as { pointerActive: boolean }).pointerActive).toBeFalse();
  });

  it('should skip browser DOM setup when running on server platform', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [SpacetimeFabricCanvasComponent],
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    }).compileComponents();

    const serverFixture = TestBed.createComponent(SpacetimeFabricCanvasComponent);
    serverFixture.detectChanges();
    expect(serverFixture.componentInstance).toBeTruthy();
    serverFixture.destroy();
  });
});
