import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AiApproachComponent } from './ai-approach.component';
import { routes } from '../../app.routes';

describe('AiApproachComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiApproachComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create and destroy cleanly', () => {
    const fixture = TestBed.createComponent(AiApproachComponent);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.componentInstance).toBeTruthy();
    expect(() => fixture.destroy()).not.toThrow();
  });

  it('should render the hero heading and neural network canvas', () => {
    const fixture = TestBed.createComponent(AiApproachComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toContain('How We Use AI to');
    expect(el.querySelector('h1')?.textContent).toContain('Build Better');
    expect(el.querySelector('canvas')).toBeTruthy();
    fixture.destroy();
  });

  it('should render all four AI pillars with titles and tags', () => {
    const fixture = TestBed.createComponent(AiApproachComponent);
    fixture.detectChanges();

    const text: string = fixture.nativeElement.textContent ?? '';
    expect(fixture.componentInstance.pillars.length).toBe(4);
    for (const pillar of fixture.componentInstance.pillars) {
      expect(text).toContain(pillar.title);
      for (const tag of pillar.tags) {
        expect(text).toContain(tag);
      }
    }
    fixture.destroy();
  });

  it('should render all five AI-augmented workflow steps', () => {
    const fixture = TestBed.createComponent(AiApproachComponent);
    fixture.detectChanges();

    const text: string = fixture.nativeElement.textContent ?? '';
    expect(fixture.componentInstance.workflowSteps.length).toBe(5);
    for (const step of fixture.componentInstance.workflowSteps) {
      expect(text).toContain(step.step);
      expect(text).toContain(step.title);
    }
    fixture.destroy();
  });

  it('should render all neural network agents and outcomes', () => {
    const fixture = TestBed.createComponent(AiApproachComponent);
    fixture.detectChanges();

    const text: string = fixture.nativeElement.textContent ?? '';
    expect(fixture.componentInstance.agents.length).toBe(6);
    for (const agent of fixture.componentInstance.agents) {
      expect(text).toContain(agent.role);
      expect(text).toContain(agent.name);
    }

    expect(fixture.componentInstance.outcomes.length).toBe(4);
    for (const outcome of fixture.componentInstance.outcomes) {
      expect(text).toContain(outcome.value);
      expect(text).toContain(outcome.label);
    }
    fixture.destroy();
  });

  it('should render the contact CTA link', () => {
    const fixture = TestBed.createComponent(AiApproachComponent);
    fixture.detectChanges();

    const ctaLink = fixture.nativeElement.querySelector('a[href="/contact"]');
    expect(ctaLink).toBeTruthy();
    expect(ctaLink.textContent).toContain('Start a Conversation');
    fixture.destroy();
  });

  describe('route registration', () => {
    it('should register "ai-approach" route that lazy-loads AiApproachComponent', async () => {
      const route = routes.find(r => r.path === 'ai-approach');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('AiApproachComponent');
    });
  });
});
