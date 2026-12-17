import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { LucideAngularModule, Send } from 'lucide-angular';
import { InputComponent } from '../../../shared/input/input.component';
import { ButtonComponent } from '../../../shared/button/button.component';

const TOPIC_PRESETS = [
  'SaaS Platform Engineering',
  'Web / Mobile App',
  'Cloud & DevOps',
  'AI Workflow Automation',
  'IT Strategy Consulting',
];

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="form()" (ngSubmit)="submitForm.emit()" class="flex flex-col gap-6" novalidate>
      <!-- Quick topic selector -->
      <div>
        <p class="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
          What are you looking to build? <span class="font-normal normal-case text-slate-400">(optional quick-fill)</span>
        </p>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Project topic presets">
          @for (topic of topics; track topic) {
            <button
              type="button"
              (click)="selectTopic(topic)"
              [attr.aria-pressed]="getControl('subject').value === topic"
              [class]="getControl('subject').value === topic
                ? 'rounded-full border border-indigo-400/60 bg-indigo-500/20 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                : 'rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-indigo-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'"
            >
              {{ topic }}
            </button>
          }
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <app-input
          label="Full Name"
          [control]="getControl('fullName')"
          placeholder="Your full name"
        />
        <app-input
          label="Email Address"
          [control]="getControl('email')"
          type="email"
          placeholder="your@email.com"
        />
      </div>

      <app-input
        label="Subject"
        [control]="getControl('subject')"
        placeholder="How can we help?"
      />

      <div class="relative">
        <app-input
          label="Project Details"
          [control]="getControl('message')"
          type="textarea"
          placeholder="Share your goals, timeline, or technical challenges..."
        />
        <span class="pointer-events-none absolute right-0 top-0 text-xs text-slate-400">
          {{ (getControl('message').value ?? '').length }} / 10+ chars
        </span>
      </div>

      <div class="pt-1">
        <app-button type="submit" variant="primary" size="lg" [disabled]="submitting()" class="w-full [&>button]:w-full">
          <lucide-icon [img]="sendIcon" [size]="16" aria-hidden="true" />
          <span>{{ submitting() ? 'Sending Message…' : 'Send Message' }}</span>
        </app-button>
      </div>
    </form>
  `,
})
export class ContactFormComponent {
  form = input.required<FormGroup>();
  submitting = input(false);
  submitForm = output<void>();

  readonly topics = TOPIC_PRESETS;
  readonly sendIcon = Send;

  getControl(name: string): FormControl {
    return this.form().get(name) as FormControl;
  }

  selectTopic(topic: string): void {
    const ctrl = this.getControl('subject');
    ctrl.setValue(topic);
    ctrl.markAsDirty();
    ctrl.markAsTouched();
  }
}
