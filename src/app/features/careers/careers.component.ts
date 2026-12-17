import { Component, ChangeDetectionStrategy, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  Rocket,
  Globe,
  BookOpen,
  Handshake,
  PartyPopper,
  Sparkles,
  ArrowRight,
  Send,
  Mail,
  MapPin,
  Check,
  LucideIconData,
} from 'lucide-angular';
import { EmailService } from '../../core/email.service';
import { COMPANY_VALUES, WHY_JOIN_ITEMS } from '../../data/static/careers.data';
import { CompanyValue, WhyJoinItem } from '../../data/models/careers.model';
import { minLengthTrimmed } from '../contact/validators';

interface CareersFormControls {
  fullName: FormControl<string | null>;
  email: FormControl<string | null>;
  designation: FormControl<string | null>;
  yearsOfExperience: FormControl<number | null>;
}

const HIRING_STEPS = [
  {
    title: 'Application Review',
    detail: 'Our engineering team reviews your background, shipped work, and area of interest.',
  },
  {
    title: 'Technical Conversation',
    detail: 'A practical discussion focused on architecture, problem-solving, and engineering craft.',
  },
  {
    title: 'Team Alignment',
    detail: 'Meet key collaborators to align on expectations, growth, and product impact.',
  },
];

const ROLE_PRESETS = [
  'Full-Stack Engineer',
  'Frontend / Angular Engineer',
  'Backend / .NET Engineer',
  'Cloud & DevOps Engineer',
  'AI / LLM Engineer',
];

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative min-h-screen overflow-hidden bg-surface px-6 py-20">
      <!-- Subtle background depth -->
      <div class="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-brand-primary/12 blur-3xl" aria-hidden="true"></div>
      <div class="pointer-events-none absolute top-1/2 right-0 h-80 w-80 rounded-full bg-brand-secondary/10 blur-3xl" aria-hidden="true"></div>
      <div class="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden="true"></div>

      <div class="relative mx-auto max-w-6xl">

        <!-- Hero -->
        <section class="mb-20 text-center">
          <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-300">
            <lucide-icon [img]="sparklesIcon" [size]="14" class="text-brand-accent" aria-hidden="true" />
            <span>Careers at Compufy</span>
          </div>
          <h1 class="mb-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Build the Future
            <span class="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent"> With Us</span>
          </h1>
          <p class="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Join a team of passionate engineers and consultants who care deeply about craft, collaboration, and delivering real value.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#apply"
              class="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>Apply Now</span>
              <lucide-icon [img]="arrowRightIcon" [size]="16" aria-hidden="true" />
            </a>
            <a
              href="#values"
              class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>Explore Our Culture</span>
            </a>
          </div>
        </section>

        <!-- Values Section -->
        <section id="values" class="mb-20 scroll-mt-24">
          <div class="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">Principles</p>
              <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">
                Our <span class="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Values</span>
              </h2>
            </div>
            <p class="max-w-md text-sm text-slate-400">The principles that guide how we engineer software, collaborate remotely, and partner with clients.</p>
          </div>
          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            @for (value of companyValues; track value.title) {
              <div class="premium-card premium-card-hover flex flex-col rounded-2xl border border-white/10 p-6">
                <div class="mb-5 flex items-center justify-between">
                  <div
                    class="h-1.5 w-10 rounded-full"
                    [class.bg-brand-primary]="value.accentColor === 'brand-primary'"
                    [class.bg-brand-secondary]="value.accentColor === 'brand-secondary'"
                    [class.bg-brand-accent]="value.accentColor === 'brand-accent'"
                  ></div>
                  <span class="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-400">
                    0{{ $index + 1 }}
                  </span>
                </div>
                <h3 class="mb-2 font-display text-base font-bold text-white">{{ value.title }}</h3>
                <p class="text-sm leading-relaxed text-slate-400">{{ value.description }}</p>
              </div>
            }
          </div>
        </section>

        <!-- Why Join Section -->
        <section id="culture" class="mb-20 scroll-mt-24">
          <div class="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">Environment</p>
              <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">
                Why Join <span class="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Compufy?</span>
              </h2>
            </div>
            <p class="max-w-md text-sm text-slate-400">What makes our engineering environment a thoughtful place to grow your craft.</p>
          </div>
          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            @for (item of whyJoinItems; track item.title) {
              <div class="premium-card premium-card-hover flex flex-col rounded-2xl border border-white/10 p-6">
                <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-brand-secondary/10 text-violet-300">
                  <lucide-icon [img]="getWhyJoinIcon(item.icon)" [size]="20" aria-hidden="true" />
                </div>
                <h3 class="mb-2 font-display text-base font-bold text-white">{{ item.title }}</h3>
                <p class="text-sm leading-relaxed text-slate-400">{{ item.description }}</p>
              </div>
            }
          </div>
        </section>

        <!-- Application Section -->
        <section id="apply" class="scroll-mt-24">
          <div class="grid items-start gap-8 lg:grid-cols-12">

            <!-- Left Column: Hiring Process & Direct Info -->
            <div class="flex flex-col gap-6 lg:col-span-5">
              <div class="premium-card rounded-2xl border border-white/10 p-6">
                <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">Join the Team</p>
                <h2 class="mb-2 font-display text-2xl font-bold text-white sm:text-3xl">Apply Now</h2>
                <p class="mb-6 text-sm leading-relaxed text-slate-400">
                  Ready to build meaningful software with us? Send your details below and our engineering team will review your profile.
                </p>

                <div class="border-t border-white/10 pt-5">
                  <p class="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">Hiring Process</p>
                  <ol class="space-y-4">
                    @for (step of hiringSteps; track step.title) {
                      <li class="flex items-start gap-3">
                        <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/15 text-xs font-bold text-indigo-300">
                          {{ $index + 1 }}
                        </span>
                        <div>
                          <p class="text-sm font-medium text-white">{{ step.title }}</p>
                          <p class="text-xs leading-relaxed text-slate-400">{{ step.detail }}</p>
                        </div>
                      </li>
                    }
                  </ol>
                </div>
              </div>

              <div class="premium-card rounded-2xl border border-white/10 p-6">
                <p class="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">Direct Talent Desk</p>
                <div class="space-y-4">
                  <div class="flex items-center justify-between gap-3">
                    <div class="flex min-w-0 items-center gap-3">
                      <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-brand-accent/10 text-brand-accent">
                        <lucide-icon [img]="mailIcon" [size]="18" aria-hidden="true" />
                      </span>
                      <div class="min-w-0">
                        <p class="text-xs text-slate-400">Email</p>
                        <a
                          href="mailto:compufykanpur@gmail.com?subject=Career%20Inquiry"
                          class="block truncate text-sm font-medium text-white transition-colors hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                          compufykanpur&#64;gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      (click)="copyEmail()"
                      class="shrink-0 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      [attr.aria-label]="copiedEmail() ? 'Email address copied' : 'Copy email address'"
                    >
                      @if (copiedEmail()) {
                        <span class="inline-flex items-center gap-1 text-emerald-400">
                          <lucide-icon [img]="checkIcon" [size]="12" aria-hidden="true" />
                          Copied
                        </span>
                      } @else {
                        <span>Copy</span>
                      }
                    </button>
                  </div>

                  <div class="flex items-start gap-3 border-t border-white/10 pt-4">
                    <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-brand-primary/10 text-indigo-300">
                      <lucide-icon [img]="mapPinIcon" [size]="18" aria-hidden="true" />
                    </span>
                    <div>
                      <p class="text-xs text-slate-400">Work Mode</p>
                      <p class="text-sm font-medium text-white">Remote-First Engineering</p>
                      <p class="text-xs text-slate-400">Headquartered in Kanpur, India — async-friendly across time zones</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Column: Application Form / Success State -->
            <div class="lg:col-span-7">
              @if (submitted()) {
                <div class="premium-card rounded-2xl border border-brand-accent/30 p-10 text-center">
                  <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-accent/30 bg-brand-accent/10 text-brand-accent">
                    <lucide-icon [img]="partyIcon" [size]="30" aria-hidden="true" />
                  </div>
                  <h3 class="mb-2 font-display text-2xl font-bold text-white">Application Received!</h3>
                  <p class="mx-auto mb-6 max-w-md text-sm leading-relaxed text-slate-300">
                    Our talent acquisition team will connect with you shortly.
                  </p>
                  <button
                    type="button"
                    (click)="resetApplication()"
                    class="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    Submit Another Application
                  </button>
                </div>
              } @else {
                <div class="premium-card rounded-2xl border border-white/10 p-6 sm:p-8">
                  <div class="mb-6">
                    <h3 class="font-display text-xl font-bold text-white sm:text-2xl">Candidate Details</h3>
                    <p class="mt-1 text-sm text-slate-400">Share your contact information and primary engineering focus.</p>
                  </div>

                  @if (submitError()) {
                    <div class="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400" role="alert">
                      {{ submitError() }}
                    </div>
                  }

                  <!-- Quick-fill Areas of Interest -->
                  <div class="mb-6">
                    <p class="mb-2.5 text-xs font-medium uppercase tracking-wider text-slate-300">
                      Area of interest <span class="normal-case text-slate-400">(optional quick-fill)</span>
                    </p>
                    <div class="flex flex-wrap gap-2">
                      @for (role of rolePresets; track role) {
                        <button
                          type="button"
                          (click)="selectRolePreset(role)"
                          [class]="
                            applicationForm.controls.designation.value === role
                              ? 'rounded-full border border-indigo-400/50 bg-indigo-500/20 px-3 py-1.5 text-xs font-medium text-indigo-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                              : 'rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                          "
                        >
                          {{ role }}
                        </button>
                      }
                    </div>
                  </div>

                  <form [formGroup]="applicationForm" (ngSubmit)="onSubmit()" novalidate>

                    <div class="mb-5 grid gap-5 sm:grid-cols-2">
                      <!-- Full Name -->
                      <div>
                        <label for="fullName" class="mb-1.5 block text-sm font-medium text-slate-300">Full Name</label>
                        <input
                          id="fullName"
                          type="text"
                          formControlName="fullName"
                          [attr.aria-invalid]="applicationForm.controls.fullName.invalid && applicationForm.controls.fullName.touched ? 'true' : null"
                          [attr.aria-describedby]="applicationForm.controls.fullName.invalid && applicationForm.controls.fullName.touched ? 'fullName-error' : null"
                          class="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-brand-primary/50 focus:ring-2 focus:ring-indigo-400"
                          placeholder="Your full name"
                        />
                        @if (applicationForm.controls.fullName.invalid && applicationForm.controls.fullName.touched) {
                          <p id="fullName-error" class="mt-1.5 text-xs text-red-400" role="alert">
                            @if (applicationForm.controls.fullName.hasError('required')) {
                              Full name is required
                            } @else if (applicationForm.controls.fullName.hasError('minLengthTrimmed')) {
                              Name must be at least 2 characters
                            }
                          </p>
                        }
                      </div>

                      <!-- Email -->
                      <div>
                        <label for="email" class="mb-1.5 block text-sm font-medium text-slate-300">Email Address</label>
                        <input
                          id="email"
                          type="email"
                          formControlName="email"
                          [attr.aria-invalid]="applicationForm.controls.email.invalid && applicationForm.controls.email.touched ? 'true' : null"
                          [attr.aria-describedby]="applicationForm.controls.email.invalid && applicationForm.controls.email.touched ? 'email-error' : null"
                          class="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-brand-primary/50 focus:ring-2 focus:ring-indigo-400"
                          placeholder="your@email.com"
                        />
                        @if (applicationForm.controls.email.invalid && applicationForm.controls.email.touched) {
                          <p id="email-error" class="mt-1.5 text-xs text-red-400" role="alert">
                            @if (applicationForm.controls.email.hasError('required')) {
                              Email address is required
                            } @else if (applicationForm.controls.email.hasError('email')) {
                              Please enter a valid email address
                            }
                          </p>
                        }
                      </div>
                    </div>

                    <div class="mb-8 grid gap-5 sm:grid-cols-2">
                      <!-- Designation -->
                      <div>
                        <label for="designation" class="mb-1.5 block text-sm font-medium text-slate-300">Designation / Role Applying For</label>
                        <input
                          id="designation"
                          type="text"
                          formControlName="designation"
                          [attr.aria-invalid]="applicationForm.controls.designation.invalid && applicationForm.controls.designation.touched ? 'true' : null"
                          [attr.aria-describedby]="applicationForm.controls.designation.invalid && applicationForm.controls.designation.touched ? 'designation-error' : null"
                          class="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-brand-primary/50 focus:ring-2 focus:ring-indigo-400"
                          placeholder="e.g. Frontend Engineer"
                        />
                        @if (applicationForm.controls.designation.invalid && applicationForm.controls.designation.touched) {
                          <p id="designation-error" class="mt-1.5 text-xs text-red-400" role="alert">
                            Designation is required
                          </p>
                        }
                      </div>

                      <!-- Years of Experience -->
                      <div>
                        <label for="yearsOfExperience" class="mb-1.5 block text-sm font-medium text-slate-300">Years of Experience</label>
                        <input
                          id="yearsOfExperience"
                          type="number"
                          formControlName="yearsOfExperience"
                          [attr.aria-invalid]="applicationForm.controls.yearsOfExperience.invalid && applicationForm.controls.yearsOfExperience.touched ? 'true' : null"
                          [attr.aria-describedby]="applicationForm.controls.yearsOfExperience.invalid && applicationForm.controls.yearsOfExperience.touched ? 'yearsOfExperience-error' : null"
                          class="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-brand-primary/50 focus:ring-2 focus:ring-indigo-400"
                          placeholder="0"
                          min="0"
                          max="50"
                        />
                        @if (applicationForm.controls.yearsOfExperience.invalid && applicationForm.controls.yearsOfExperience.touched) {
                          <p id="yearsOfExperience-error" class="mt-1.5 text-xs text-red-400" role="alert">
                            @if (applicationForm.controls.yearsOfExperience.hasError('required')) {
                              Years of experience is required
                            } @else {
                              Please enter a valid number of years (0–50)
                            }
                          </p>
                        }
                      </div>
                    </div>

                    <button
                      type="submit"
                      [disabled]="submitting()"
                      aria-label="Submit job application"
                      class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      @if (!submitting()) {
                        <lucide-icon [img]="sendIcon" [size]="16" aria-hidden="true" />
                      }
                      <span>{{ submitting() ? 'Submitting…' : 'Submit Application' }}</span>
                    </button>
                  </form>
                </div>
              }
            </div>

          </div>
        </section>

      </div>
    </div>
  `,
})
export class CareersComponent {
  private readonly emailService = inject(EmailService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly partyIcon = PartyPopper;
  readonly sparklesIcon = Sparkles;
  readonly arrowRightIcon = ArrowRight;
  readonly sendIcon = Send;
  readonly mailIcon = Mail;
  readonly mapPinIcon = MapPin;
  readonly checkIcon = Check;

  readonly hiringSteps = HIRING_STEPS;
  readonly rolePresets = ROLE_PRESETS;

  private readonly iconMap: Record<string, LucideIconData> = {
    rocket: Rocket,
    globe: Globe,
    'book-open': BookOpen,
    handshake: Handshake,
  };

  getWhyJoinIcon(name: string): LucideIconData {
    return this.iconMap[name] ?? Rocket;
  }

  companyValues: CompanyValue[] = COMPANY_VALUES;
  whyJoinItems: WhyJoinItem[] = WHY_JOIN_ITEMS;

  readonly submitted = signal(false);
  readonly submitting = signal(false);
  readonly submitError = signal<string | null>(null);
  readonly copiedEmail = signal(false);

  readonly applicationForm = new FormGroup<CareersFormControls>({
    fullName: new FormControl<string | null>(null, [Validators.required, minLengthTrimmed(2)]),
    email: new FormControl<string | null>(null, [Validators.required, Validators.email]),
    designation: new FormControl<string | null>(null, [Validators.required]),
    yearsOfExperience: new FormControl<number | null>(null, [Validators.required, Validators.min(0), Validators.max(50)]),
  });

  selectRolePreset(role: string): void {
    this.applicationForm.controls.designation.setValue(role);
    this.applicationForm.controls.designation.markAsDirty();
    this.applicationForm.controls.designation.markAsTouched();
  }

  copyEmail(): void {
    if (!this.isBrowser || !navigator.clipboard) {
      return;
    }
    navigator.clipboard.writeText('compufykanpur@gmail.com').then(() => {
      this.copiedEmail.set(true);
      setTimeout(() => this.copiedEmail.set(false), 2000);
    });
  }

  resetApplication(): void {
    this.submitted.set(false);
    this.submitError.set(null);
    this.applicationForm.reset();
  }

  onSubmit(): void {
    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }
    const { fullName, email, designation, yearsOfExperience } = this.applicationForm.value;
    this.submitting.set(true);
    this.submitError.set(null);
    this.emailService
      .sendCareersEmail({
        fullName: fullName ?? '',
        email: email ?? '',
        designation: designation ?? '',
        yearsOfExperience: yearsOfExperience ?? 0,
      })
      .then(() => {
        this.submitted.set(true);
        this.applicationForm.reset();
      })
      .catch(() => {
        this.submitError.set('Something went wrong. Please try again.');
      })
      .finally(() => {
        this.submitting.set(false);
      });
  }
}
