import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="premium-card premium-card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 p-7 backdrop-blur-glass">
      @if (icon()) {
        <div class="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400 shadow-inner">
          <lucide-icon [name]="icon()" [size]="20" aria-hidden="true" />
        </div>
      }
      @if (subtitle()) {
        <p class="mb-1.5 text-xs font-semibold uppercase tracking-widest text-brand-accent">{{ subtitle() }}</p>
      }
      <h3 class="mb-2.5 text-lg font-bold text-white">{{ title() }}</h3>
      <p class="flex-1 text-sm leading-relaxed text-slate-400">{{ description() }}</p>
      @if (cta()) {
        <div class="mt-6 flex items-center gap-1.5 text-sm font-semibold text-indigo-400 transition-colors duration-200 group-hover:text-brand-accent">
          <span>{{ cta() }}</span>
          <lucide-icon name="arrow-right" [size]="15" class="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </div>
      }
    </div>
  `,
})
export class CardComponent {
  title = input.required<string>();
  description = input.required<string>();
  icon = input<string>('');
  subtitle = input<string>('');
  cta = input<string>('');
}
