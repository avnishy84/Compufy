import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Check } from 'lucide-angular';
import { Service } from '../../../data/models/service.model';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [LucideAngularModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex h-full' },
  template: `
    <a
      [routerLink]="['/services', service().slug]"
      [attr.data-title]="service().title"
      [attr.data-description]="service().description"
      class="target premium-card premium-card-hover group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 p-6 text-left backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
    >
      <!-- Subtle top accent bar on hover -->
      <div
        class="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        [class]="accentBarClass()"
        aria-hidden="true"
      ></div>

      <!-- Header row: icon + category pill -->
      <div class="mb-5 flex items-center justify-between gap-3">
        <div
          class="flex h-11 w-11 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105"
          [class]="iconBoxClass()"
        >
          <lucide-icon [name]="service().iconName" [size]="20" aria-hidden="true" />
        </div>
        <span class="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-slate-400">
          {{ categoryBadge() }}
        </span>
      </div>

      <!-- Content -->
      <h3 class="mb-2 text-lg font-bold text-white transition-colors group-hover:text-indigo-300">{{ service().title }}</h3>
      <p class="text-sm leading-relaxed text-slate-400">{{ service().description }}</p>

      <!-- Key capability highlights -->
      @if (service().features?.length) {
        <ul class="mt-4 space-y-1.5 border-t border-white/5 pt-4">
          @for (feat of service().features!.slice(0, 2); track feat) {
            <li class="flex items-start gap-2 text-xs text-slate-300">
              <lucide-icon [img]="checkIcon" [size]="13" class="mt-0.5 shrink-0 text-brand-accent" aria-hidden="true" />
              <span class="line-clamp-1">{{ feat }}</span>
            </li>
          }
        </ul>
      }

      <!-- Footer CTA -->
      <div class="mt-auto pt-5 flex items-center justify-between">
        <span class="text-xs font-semibold text-indigo-400 group-hover:text-brand-accent transition-colors">View capabilities</span>
        <lucide-icon
          name="arrow-right"
          [size]="14"
          aria-hidden="true"
          class="ml-2 shrink-0 text-indigo-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-accent"
        />
      </div>
    </a>
  `,
})
export class ServiceCardComponent {
  service = input.required<Service>();
  readonly checkIcon = Check;

  readonly categoryBadge = computed(() => {
    switch (this.service().category) {
      case 'web-development': return 'Engineering';
      case 'digital-solutions': return 'Cloud & Growth';
      case 'pitc': return 'Advisory';
      default: return 'Service';
    }
  });

  readonly iconBoxClass = computed(() => {
    switch (this.service().category) {
      case 'digital-solutions':
        return 'bg-cyan-500/10 text-cyan-400 ring-cyan-400/25 group-hover:bg-cyan-500/20';
      case 'pitc':
        return 'bg-violet-500/10 text-violet-300 ring-violet-400/25 group-hover:bg-violet-500/20';
      default:
        return 'bg-indigo-500/10 text-indigo-400 ring-indigo-400/25 group-hover:bg-indigo-500/20';
    }
  });

  readonly accentBarClass = computed(() => {
    switch (this.service().category) {
      case 'digital-solutions':
        return 'bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent';
      case 'pitc':
        return 'bg-gradient-to-r from-transparent via-violet-400/80 to-transparent';
      default:
        return 'bg-gradient-to-r from-transparent via-indigo-400/80 to-transparent';
    }
  });
}
