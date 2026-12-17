import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { ServiceCategory } from '../../../data/models/service.model';
import { ServiceCardComponent } from '../service-card/service-card.component';

@Component({
  selector: 'app-service-category',
  standalone: true,
  imports: [ServiceCardComponent, UpperCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-16 last:mb-0">
      <!-- Category header -->
      <div class="mb-8 flex flex-wrap items-center gap-4">
        <div class="flex flex-col">
          <span class="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-accent">{{ category().id | uppercase }}</span>
          <h2 class="text-2xl font-bold text-white sm:text-3xl">{{ category().label }}</h2>
        </div>
        <div class="ml-2 hidden flex-1 h-px bg-gradient-to-r from-indigo-500/40 via-cyan-500/20 to-transparent sm:block"></div>
        <span class="ml-auto rounded-full border border-white/10 bg-slate-800/80 px-3.5 py-1 text-xs font-medium text-slate-300">
          {{ category().services.length }} {{ category().services.length === 1 ? 'service' : 'services' }}
        </span>
      </div>
      <!-- Cards grid: 3 cols for 6-item categories (2 balanced rows), 2 cols on lg for 4-item categories (2 balanced rows) -->
      <div [class]="gridClass()">
        @for (service of category().services; track service.id) {
          <app-service-card [service]="service" />
        }
      </div>
    </div>
  `,
})
export class ServiceCategoryComponent {
  category = input.required<ServiceCategory>();

  readonly gridClass = computed(() => {
    const count = this.category().services.length;
    if (count === 4) {
      return 'grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4';
    }
    return 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3';
  });
}
