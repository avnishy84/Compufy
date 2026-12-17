import { Component, ChangeDetectionStrategy, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, CircleCheck, ArrowRight } from 'lucide-angular';
import { successFade } from '../../../shared/animations/animations';

@Component({
  selector: 'app-success-message',
  standalone: true,
  imports: [LucideAngularModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [successFade],
  template: `
    <div
      class="premium-card flex flex-col items-center gap-4 rounded-2xl border border-emerald-500/30 p-8 sm:p-10 text-center"
      [@successFade]
    >
      <div class="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-400" aria-hidden="true">
        <lucide-icon [img]="checkIcon" [size]="30" aria-hidden="true" />
      </div>
      <h2 class="text-2xl font-bold text-white">Message Sent!</h2>
      <p class="max-w-md text-slate-300 leading-relaxed">
        Thank you for reaching out. Our team has received your inquiry and will get back to you shortly.
      </p>
      <div class="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          (click)="sendAnother.emit()"
          class="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          Send Another Message
        </button>
        <a
          routerLink="/services"
          class="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <span>Explore Services</span>
          <lucide-icon [img]="arrowRightIcon" [size]="15" aria-hidden="true" />
        </a>
      </div>
    </div>
  `,
})
export class SuccessMessageComponent {
  readonly checkIcon = CircleCheck;
  readonly arrowRightIcon = ArrowRight;
  readonly sendAnother = output<void>();
}
