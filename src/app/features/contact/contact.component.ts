import { Component, ChangeDetectionStrategy, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { LucideAngularModule, Mail, MapPin, Sparkles, Check, ExternalLink } from 'lucide-angular';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { SuccessMessageComponent } from './success-message/success-message.component';
import { EmailService } from '../../core/email.service';
import { minLengthTrimmed } from './validators';
import { scrollReveal } from '../../shared/animations/animations';

interface ContactFormControls {
  fullName: FormControl<string | null>;
  email: FormControl<string | null>;
  subject: FormControl<string | null>;
  message: FormControl<string | null>;
}

const NEXT_STEPS = [
  {
    title: 'Brief Review',
    detail: 'An engineering lead reviews your goals, timeline, and technical requirements.',
  },
  {
    title: 'Architecture & Scope Sync',
    detail: 'We align on approach, stack choices, and key milestones together.',
  },
  {
    title: 'Clear Delivery Plan',
    detail: 'You receive a transparent roadmap and actionable next steps.',
  },
];

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, ContactFormComponent, SuccessMessageComponent, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [scrollReveal],
  template: `
    <div class="relative min-h-screen overflow-hidden bg-surface px-6 py-20">
      <!-- Subtle background depth -->
      <div class="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-brand-primary/12 blur-3xl" aria-hidden="true"></div>
      <div class="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden="true"></div>

      <div class="relative mx-auto max-w-6xl" [@scrollReveal]>
        <!-- Header -->
        <div class="mb-10 max-w-2xl">
          <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-300">
            <lucide-icon [img]="sparklesIcon" [size]="14" class="text-brand-accent" aria-hidden="true" />
            <span>Start a Conversation</span>
          </div>
          <h1 class="mb-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Get In
            <span class="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p class="text-base leading-relaxed text-slate-300 sm:text-lg">
            Have a SaaS product, cloud migration, or AI automation initiative in mind? Tell us what you are building and our team will connect with you.
          </p>
        </div>

        <div class="grid gap-8 lg:grid-cols-12 lg:items-stretch">

          <!-- Left column: direct channels & expectations -->
          <div class="lg:col-span-5 flex flex-col gap-6">
            <!-- Direct Channels -->
            <div class="premium-card rounded-2xl border border-white/10 p-6 sm:p-7 space-y-5">
              <h2 class="text-xs font-semibold uppercase tracking-widest text-slate-400">Direct Channels</h2>

              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3">
                  <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-brand-accent">
                    <lucide-icon [img]="mailIcon" [size]="18" aria-hidden="true" />
                  </div>
                  <div>
                    <p class="text-xs font-medium text-slate-400">Email</p>
                    <a
                      href="mailto:compufykanpur@gmail.com"
                      class="text-sm font-semibold text-white hover:text-brand-accent transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      compufykanpur&#64;gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  (click)="copyEmail()"
                  class="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  [attr.aria-label]="copied() ? 'Email copied to clipboard' : 'Copy email address'"
                >
                  @if (copied()) {
                    <span class="inline-flex items-center gap-1 text-emerald-300">
                      <lucide-icon [img]="checkIcon" [size]="12" aria-hidden="true" />
                      Copied
                    </span>
                  } @else {
                    Copy
                  }
                </button>
              </div>

              <div class="h-px bg-white/10"></div>

              <div class="flex items-start gap-3">
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                  <lucide-icon [img]="mapPinIcon" [size]="18" aria-hidden="true" />
                </div>
                <div>
                  <p class="text-xs font-medium text-slate-400">Location</p>
                  <p class="text-sm font-semibold text-white">Kanpur, Uttar Pradesh, India</p>
                  <p class="text-xs text-slate-400">Remote-ready engineering across time zones</p>
                </div>
              </div>

              <div class="h-px bg-white/10"></div>

              <div class="flex items-center justify-between text-sm">
                <span class="text-slate-400">Leadership Profile</span>
                <a
                  href="https://www.linkedin.com/in/avnishy84/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 font-medium text-indigo-400 hover:text-brand-accent transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <span>LinkedIn (CTO)</span>
                  <lucide-icon [img]="externalLinkIcon" [size]="13" aria-hidden="true" />
                </a>
              </div>
            </div>

            <!-- What happens next -->
            <div class="premium-card flex-1 rounded-2xl border border-white/10 p-6 sm:p-7 flex flex-col justify-center">
              <h2 class="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">What Happens Next</h2>
              <ol class="space-y-4">
                @for (step of nextSteps; track step.title; let i = $index) {
                  <li class="flex items-start gap-3.5">
                    <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-bold text-indigo-300 ring-1 ring-indigo-400/30">
                      {{ i + 1 }}
                    </span>
                    <div>
                      <p class="text-sm font-semibold text-white">{{ step.title }}</p>
                      <p class="text-xs leading-relaxed text-slate-400">{{ step.detail }}</p>
                    </div>
                  </li>
                }
              </ol>
            </div>
          </div>

          <!-- Right column: Form / Success -->
          <div class="lg:col-span-7 flex">
            @if (submitted()) {
              <app-success-message class="w-full" (sendAnother)="resetSubmitted()" />
            } @else {
              <div class="premium-card relative w-full overflow-hidden rounded-3xl border border-white/10 p-7 sm:p-9 flex flex-col justify-between">
                <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" aria-hidden="true"></div>
                <div>
                  <div class="mb-6">
                    <h2 class="text-xl font-bold text-white sm:text-2xl">Send us a message</h2>
                    <p class="mt-1 text-sm text-slate-400">Fill in the details below and we will follow up by email.</p>
                  </div>
                  @if (submitError()) {
                    <div class="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400" role="alert">
                      {{ submitError() }}
                    </div>
                  }
                  <app-contact-form [form]="contactForm" [submitting]="submitting()" (submitForm)="onSubmit()" />
                </div>
              </div>
            }
          </div>

        </div>
      </div>
    </div>
  `,
})
export class ContactComponent {
  private readonly emailService = inject(EmailService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly mailIcon = Mail;
  readonly mapPinIcon = MapPin;
  readonly sparklesIcon = Sparkles;
  readonly checkIcon = Check;
  readonly externalLinkIcon = ExternalLink;
  readonly nextSteps = NEXT_STEPS;

  readonly submitted = signal(false);
  readonly submitting = signal(false);
  readonly submitError = signal<string | null>(null);
  readonly copied = signal(false);

  readonly contactForm = new FormGroup<ContactFormControls>({
    fullName: new FormControl('', [minLengthTrimmed(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    subject: new FormControl('', [Validators.required]),
    message: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });

  copyEmail(): void {
    if (!this.isBrowser || !navigator.clipboard) return;
    void navigator.clipboard.writeText('compufykanpur@gmail.com').then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }

  resetSubmitted(): void {
    this.submitted.set(false);
    this.submitError.set(null);
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    const { fullName, email, subject, message } = this.contactForm.value;
    this.submitting.set(true);
    this.submitError.set(null);
    this.emailService
      .sendContactEmail({
        fullName: fullName ?? '',
        email: email ?? '',
        subject: subject ?? '',
        message: message ?? '',
      })
      .then(() => {
        this.submitted.set(true);
        this.contactForm.reset();
      })
      .catch(() => {
        this.submitError.set('Failed to send message. Please try again.');
      })
      .finally(() => {
        this.submitting.set(false);
      });
  }
}
