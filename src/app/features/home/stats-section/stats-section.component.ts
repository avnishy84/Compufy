import { Component, ChangeDetectionStrategy } from '@angular/core';
import { scrollReveal } from '../../../shared/animations/animations';

const STATS = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+', label: 'Years of Experience' },
  { value: '3', label: 'Countries Served' },
];

@Component({
  selector: 'app-stats-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [scrollReveal],
  template: `
    <section class="relative border-y border-white/10 bg-slate-900/60 px-6 py-14" [@scrollReveal]>
      <div class="mx-auto max-w-6xl">
        <div class="grid grid-cols-2 divide-white/10 sm:grid-cols-4 sm:divide-x">
          @for (stat of stats; track stat.label) {
            <div class="flex flex-col items-center gap-1.5 px-4 py-4 text-center sm:py-2">
              <span class="font-display tabular-nums bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
                {{ stat.value }}
              </span>
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">{{ stat.label }}</span>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class StatsSectionComponent {
  readonly stats = STATS;
}
