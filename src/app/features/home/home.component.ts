import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeroSectionComponent } from './hero-section/hero-section.component';
import { WhatWeDoSectionComponent } from './what-we-do/what-we-do-section.component';
import { StatsSectionComponent } from './stats-section/stats-section.component';
import { HowWeWorkSectionComponent } from './how-we-work-section/how-we-work-section.component';
import { CtaSectionComponent } from './cta-section/cta-section.component';
import { AiTeaserSectionComponent } from './ai-teaser-section/ai-teaser-section.component';
import { PartnersSectionComponent } from './partners-section/partners-section.component';
import { CaseStudiesSectionComponent } from '../case-studies/case-studies-section/case-studies-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroSectionComponent,
    WhatWeDoSectionComponent,
    StatsSectionComponent,
    AiTeaserSectionComponent,
    HowWeWorkSectionComponent,
    CaseStudiesSectionComponent,
    PartnersSectionComponent,
    CtaSectionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      <app-hero-section />
      <app-what-we-do-section />
      @defer (on viewport) {
        <app-stats-section />
      } @placeholder {
        <div class="bg-surface-card min-h-[260px] sm:min-h-[192px]" aria-hidden="true"></div>
      }
      @defer (on viewport) {
        <app-ai-teaser-section />
      } @placeholder {
        <div class="bg-surface min-h-[760px] lg:min-h-[552px]" aria-hidden="true"></div>
      }
      @defer (on viewport) {
        <app-how-we-work-section />
      } @placeholder {
        <div class="bg-surface min-h-[960px] sm:min-h-[680px] lg:min-h-[520px]" aria-hidden="true"></div>
      }
      @defer (on viewport) {
        <app-case-studies-section />
      } @placeholder {
        <div class="bg-surface min-h-[1100px] lg:min-h-[540px]" aria-hidden="true"></div>
      }
      <!-- TODO: Add client testimonials section once verified client quotes and attributions are available -->
      @defer (on viewport) {
        <app-partners-section />
      } @placeholder {
        <div class="bg-surface min-h-[820px] sm:min-h-[560px] lg:min-h-[420px]" aria-hidden="true"></div>
      }
      @defer (on viewport) {
        <app-cta-section />
      } @placeholder {
        <div class="bg-surface min-h-[460px] sm:min-h-[400px]" aria-hidden="true"></div>
      }
    </div>
  `,
})
export class HomeComponent {}
