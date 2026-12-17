import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  TemplateRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-card-slider',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @if (items().length) {
      <div
        class="relative"
        role="region"
        aria-roledescription="carousel"
        [attr.aria-label]="ariaLabel()"
        (mouseenter)="pauseAuto()"
        (mouseleave)="resumeAuto()"
        (focusin)="pauseAuto()"
        (focusout)="onFocusOut($event)"
        (touchstart)="onTouchStart($event)"
        (touchend)="onTouchEnd($event)"
      >
        <div class="overflow-hidden px-1 py-2 sm:px-0">
          <!-- Track: [clones-before] [real items] [clones-after] -->
          <div
            class="flex items-stretch"
            [style.transition]="transitioning() && !reducedMotion ? 'transform 500ms ease-in-out' : 'none'"
            [style.transform]="'translateX(-' + offset() + '%)'"
          >
            <!-- Leading clones -->
            @for (item of leadingClones(); track 'lead-' + $index) {
              <div [style.width]="cardWidth()" class="flex-shrink-0 px-3" aria-hidden="true" inert>
                <ng-container *ngTemplateOutlet="itemTemplate(); context: { $implicit: item }"></ng-container>
              </div>
            }

            <!-- Real items -->
            @for (item of items(); track trackItem(item, $index)) {
              <div [style.width]="cardWidth()" class="flex-shrink-0 px-3">
                <ng-container *ngTemplateOutlet="itemTemplate(); context: { $implicit: item }"></ng-container>
              </div>
            }

            <!-- Trailing clones -->
            @for (item of trailingClones(); track 'trail-' + $index) {
              <div [style.width]="cardWidth()" class="flex-shrink-0 px-3" aria-hidden="true" inert>
                <ng-container *ngTemplateOutlet="itemTemplate(); context: { $implicit: item }"></ng-container>
              </div>
            }
          </div>
        </div>

        <!-- Prev -->
        <button
          type="button"
          (click)="prev()"
          class="absolute left-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-surface-card/90 text-slate-300 backdrop-blur-sm transition-all hover:border-brand-primary/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:left-0 sm:h-10 sm:w-10 sm:-translate-x-5 sm:bg-surface-card sm:text-slate-400"
          [attr.aria-label]="prevLabel()"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Next -->
        <button
          type="button"
          (click)="next()"
          class="absolute right-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-surface-card/90 text-slate-300 backdrop-blur-sm transition-all hover:border-brand-primary/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:right-0 sm:h-10 sm:w-10 sm:translate-x-5 sm:bg-surface-card sm:text-slate-400"
          [attr.aria-label]="nextLabel()"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <!-- Dot indicators -->
      <div class="mt-4 flex justify-center gap-1 sm:mt-6">
        @for (item of items(); track trackItem(item, $index); let i = $index) {
          <button
            type="button"
            (click)="goTo(i)"
            class="flex min-h-[44px] min-w-[28px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            [attr.aria-label]="getItemAriaLabel(item, i)"
            [attr.aria-current]="i === activeIndex() ? 'true' : null"
          >
            <span
              [class]="i === activeIndex()
                ? 'block h-2 w-6 rounded-full bg-brand-primary transition-all duration-300'
                : 'block h-2 w-2 rounded-full bg-slate-600 transition-all duration-300 hover:bg-slate-400'"
            ></span>
          </button>
        }
      </div>
    }
  `,
})
export class CardSliderComponent<T> implements OnInit, AfterViewInit, OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly el = inject(ElementRef);

  readonly items = input.required<T[]>();
  readonly itemTemplate = input.required<TemplateRef<{ $implicit: T }>>();
  readonly ariaLabel = input.required<string>();
  readonly prevLabel = input<string>('Previous item');
  readonly nextLabel = input<string>('Next item');
  readonly autoPlayMs = input<number>(4000);
  readonly desktopCols = input<number>(3);
  readonly trackKey = input<(item: T, index: number) => unknown>();
  readonly itemLabel = input<(item: T, index: number) => string>();

  readonly perPage = signal(1);
  readonly cardWidth = computed(() => `${100 / this.perPage()}%`);

  readonly leadingClones = computed(() => {
    const list = this.items();
    const p = this.perPage();
    if (!list.length) return [];
    const out: T[] = [];
    for (let i = 0; i < p; i++) {
      out.unshift(list[((list.length - 1 - i) % list.length + list.length) % list.length]);
    }
    return out;
  });

  readonly trailingClones = computed(() => {
    const list = this.items();
    const p = this.perPage();
    if (!list.length) return [];
    const out: T[] = [];
    for (let i = 0; i < p; i++) {
      out.push(list[i % list.length]);
    }
    return out;
  });

  readonly rawIndex = signal(1);

  readonly activeIndex = computed(() => {
    const n = this.items().length;
    if (!n) return 0;
    const p = this.perPage();
    const r = this.rawIndex();
    return (((r - p) % n) + n) % n;
  });

  readonly offset = computed(() => (this.rawIndex() / this.perPage()) * 100);
  readonly transitioning = signal(true);

  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private snapTimer: ReturnType<typeof setTimeout> | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private touchStartX = 0;
  private touchStartY = 0;
  reducedMotion = false;

  trackItem(item: T, index: number): unknown {
    const fn = this.trackKey();
    return fn ? fn(item, index) : index;
  }

  getItemAriaLabel(item: T, index: number): string {
    const fn = this.itemLabel();
    return fn ? `Go to ${fn(item, index)}` : `Go to slide ${index + 1}`;
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      this.resumeAuto();
    }
  }

  pauseAuto(): void {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }

  resumeAuto(): void {
    const interval = this.autoPlayMs();
    if (!this.isBrowser || this.reducedMotion || this.autoTimer || interval <= 0 || this.items().length <= 1) {
      return;
    }
    this.autoTimer = setInterval(() => this.next(), interval);
  }

  onFocusOut(event: FocusEvent): void {
    const current = event.currentTarget as HTMLElement | null;
    const related = event.relatedTarget as Node | null;
    if (current && related && current.contains(related)) return;
    this.resumeAuto();
  }

  onTouchStart(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    if (!touch) return;
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
    this.pauseAuto();
  }

  onTouchEnd(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    if (touch) {
      const dx = touch.clientX - this.touchStartX;
      const dy = touch.clientY - this.touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          this.next();
        } else {
          this.prev();
        }
      }
    }
    this.resumeAuto();
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    const updatePerPage = (width: number) => {
      const newPer = width >= 1024 ? this.desktopCols() : width >= 640 ? 2 : 1;
      if (newPer !== this.perPage()) {
        if (this.snapTimer) {
          clearTimeout(this.snapTimer);
          this.snapTimer = null;
        }
        this.perPage.set(newPer);
        this.transitioning.set(false);
        this.rawIndex.set(newPer);
      }
    };
    const host = this.el.nativeElement as HTMLElement;
    updatePerPage(host.offsetWidth || window.innerWidth);
    this.resizeObserver = new ResizeObserver(entries => {
      updatePerPage(entries[0].contentRect.width);
    });
    this.resizeObserver.observe(host);
    this.rawIndex.set(this.perPage());
  }

  ngOnDestroy(): void {
    if (this.autoTimer) clearInterval(this.autoTimer);
    if (this.snapTimer) clearTimeout(this.snapTimer);
    if (this.resizeObserver) this.resizeObserver.disconnect();
  }

  next(): void {
    if (this.snapTimer || !this.items().length) return;
    this.transitioning.set(true);
    const target = this.rawIndex() + 1;
    this.rawIndex.set(target);
    const n = this.items().length;
    const p = this.perPage();
    if (target >= p + n) {
      this.snapTimer = setTimeout(() => {
        this.snapTimer = null;
        this.transitioning.set(false);
        this.rawIndex.set(target - n);
      }, 500);
    }
  }

  prev(): void {
    if (this.snapTimer || !this.items().length) return;
    this.transitioning.set(true);
    const target = this.rawIndex() - 1;
    this.rawIndex.set(target);
    const p = this.perPage();
    const n = this.items().length;
    if (target < p) {
      this.snapTimer = setTimeout(() => {
        this.snapTimer = null;
        this.transitioning.set(false);
        this.rawIndex.set(target + n);
      }, 500);
    }
  }

  goTo(index: number): void {
    if (this.snapTimer) {
      clearTimeout(this.snapTimer);
      this.snapTimer = null;
    }
    this.transitioning.set(true);
    this.rawIndex.set(index + this.perPage());
  }
}
