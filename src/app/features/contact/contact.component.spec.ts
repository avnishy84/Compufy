import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { EmailService } from '../../core/email.service';
import { routes } from '../../app.routes';

function makeEmailServiceSpy(): jasmine.SpyObj<EmailService> {
  return jasmine.createSpyObj<EmailService>('EmailService', ['sendContactEmail', 'sendCareersEmail']);
}

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let emailSpy: jasmine.SpyObj<EmailService>;

  beforeEach(async () => {
    emailSpy = makeEmailServiceSpy();
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [
        provideAnimations(),
        provideRouter([]),
        { provide: EmailService, useValue: emailSpy },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  function fillValidForm(): void {
    component.contactForm.setValue({
      fullName: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'SaaS Platform Engineering',
      message: 'We need help architecting a multi-tenant SaaS platform.',
    });
  }

  it('should create and render page heading, direct channels, and next steps', () => {
    expect(component).toBeTruthy();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toContain('Get In');
    expect(el.textContent).toContain('compufykanpur@gmail.com');
    expect(el.textContent).toContain('Kanpur, Uttar Pradesh, India');
    expect(el.textContent).toContain('What Happens Next');
    expect(el.textContent).toContain('Brief Review');
  });

  it('form should have 4 controls', () => {
    const controls = Object.keys(component.contactForm.controls);
    expect(controls.length).toBe(4);
    expect(controls).toContain('fullName');
    expect(controls).toContain('email');
    expect(controls).toContain('subject');
    expect(controls).toContain('message');
  });

  it('invalid submit should mark all controls as touched and not send email', () => {
    component.onSubmit();
    const controls = component.contactForm.controls;
    expect(controls.fullName.touched).toBeTrue();
    expect(controls.email.touched).toBeTrue();
    expect(controls.subject.touched).toBeTrue();
    expect(controls.message.touched).toBeTrue();
    expect(emailSpy.sendContactEmail).not.toHaveBeenCalled();
  });

  it('should not show success state initially', () => {
    expect(component.submitted()).toBeFalse();
  });

  it('valid submit should call EmailService.sendContactEmail, set submitted, and reset form', async () => {
    emailSpy.sendContactEmail.and.returnValue(Promise.resolve());
    fillValidForm();

    component.onSubmit();
    expect(component.submitting()).toBeTrue();
    expect(emailSpy.sendContactEmail).toHaveBeenCalledOnceWith({
      fullName: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'SaaS Platform Engineering',
      message: 'We need help architecting a multi-tenant SaaS platform.',
    });

    await Promise.resolve();
    await Promise.resolve();
    fixture.detectChanges();

    expect(component.submitted()).toBeTrue();
    expect(component.submitting()).toBeFalse();
    expect(fixture.nativeElement.querySelector('app-success-message')).toBeTruthy();

    component.resetSubmitted();
    fixture.detectChanges();
    expect(component.submitted()).toBeFalse();
  });

  it('failed submit should set submitError and render alert', async () => {
    emailSpy.sendContactEmail.and.returnValue(Promise.reject(new Error('network failure')));
    fillValidForm();

    component.onSubmit();
    await Promise.resolve();
    await Promise.resolve();
    fixture.detectChanges();

    expect(component.submitted()).toBeFalse();
    expect(component.submitting()).toBeFalse();
    expect(component.submitError()).toBe('Failed to send message. Please try again.');
    const alert: HTMLElement | null = fixture.nativeElement.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain('Failed to send message. Please try again.');
  });

  describe('route registration', () => {
    it('should register "contact" route that lazy-loads ContactComponent', async () => {
      const route = routes.find(r => r.path === 'contact');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('ContactComponent');
    });
  });
});
