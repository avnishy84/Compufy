import { Component, ChangeDetectionStrategy, inject, OnInit, signal, HostListener } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { ErrorNotificationComponent } from './core/error-notification/error-notification.component';
import { ErrorHandlerService } from './core/error-handler.service';
import { FooterComponent } from './shared/footer/footer.component';
import { RocketGameOverlayComponent } from './features/rocket-game/rocket-game-overlay.component';
import { LucideAngularModule } from 'lucide-angular';
import { GameStateService } from './features/rocket-game/game-state.service';
import { SeoService } from './core/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ErrorNotificationComponent, FooterComponent, RocketGameOverlayComponent, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
    >
      Skip to main content
    </a>
    <nav aria-label="Primary navigation" class="fixed top-0 left-0 right-0 z-50 bg-surface-glass backdrop-blur-glass border-b border-white/10 shadow-[0_1px_0_0_rgba(255,255,255,0.04)]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <a routerLink="/" class="flex shrink-0 items-center gap-2 sm:gap-2.5 text-white font-display font-bold text-base sm:text-lg tracking-tight rounded-lg px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
          <img
            src="/compufy-logo.webp"
            alt=""
            width="32"
            height="31"
            aria-hidden="true"
            class="h-8 w-8 rounded-lg object-contain ring-1 ring-white/15 bg-slate-900/80 p-0.5"
          />
          <span>Compufy <span class="text-indigo-400 font-semibold ml-0.5">Technology</span></span>
        </a>
        <div class="flex items-center gap-2 sm:gap-2.5">
          <!-- Nav links: desktop -->
          <div class="hidden md:flex items-center gap-1">
            <a routerLink="/" routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}"
               class="text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium rounded-lg px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Home</a>
            <a routerLink="/services" routerLinkActive="active-link"
               class="text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium rounded-lg px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Services</a>
            <a routerLink="/ai-approach" routerLinkActive="active-link"
               class="text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium rounded-lg px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">AI Approach</a>
            <a routerLink="/who-we-are" routerLinkActive="active-link"
               class="text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium rounded-lg px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Who We Are</a>
            <a routerLink="/careers" routerLinkActive="active-link"
               class="text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium rounded-lg px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Careers</a>
            <a routerLink="/contact" routerLinkActive="active-link"
               class="text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium rounded-lg px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Contact</a>
          </div>
          <!-- Primary CTA -->
          <a
            routerLink="/contact"
            class="hidden lg:inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            Start a Project
          </a>
          <!-- Game button: always visible -->
          <button
            id="game-trigger"
            type="button"
            (click)="toggleGame($event)"
            [title]="gameState.active() ? 'Exit game (Esc)' : 'Launch rocket game'"
            [attr.aria-label]="gameState.active() ? 'Exit rocket game' : 'Launch rocket game'"
            [class]="gameState.active()
              ? 'flex min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 items-center justify-center gap-1.5 rounded-lg border border-red-500/50 bg-red-500/15 px-2.5 py-1.5 text-xs font-medium text-red-400 transition-all duration-200 hover:border-red-400 hover:bg-red-500/25 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400'
              : 'flex min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'"
          >
            @if (gameState.active()) {
              <lucide-icon name="x" [size]="14" aria-hidden="true" />
              <span class="hidden sm:inline">Exit Game</span>
            } @else {
              <lucide-icon name="gamepad-2" [size]="14" aria-hidden="true" />
              <span class="hidden sm:inline">Play</span>
            }
          </button>
          <!-- Mobile menu toggle -->
          <button
            type="button"
            class="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            (click)="toggleMobileMenu()"
          >
            @if (mobileMenuOpen()) {
              <lucide-icon name="x" [size]="20" aria-hidden="true" />
            } @else {
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            }
          </button>
        </div>
      </div>

      <!-- Mobile navigation drawer -->
      @if (mobileMenuOpen()) {
        <div id="mobile-nav-drawer" class="md:hidden border-t border-white/10 bg-surface/95 backdrop-blur-glass px-4 py-4">
          <div class="flex flex-col gap-1">
            <a routerLink="/" routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}" (click)="closeMobileMenu()"
               class="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Home</a>
            <a routerLink="/services" routerLinkActive="active-link" (click)="closeMobileMenu()"
               class="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Services</a>
            <a routerLink="/ai-approach" routerLinkActive="active-link" (click)="closeMobileMenu()"
               class="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">AI Approach</a>
            <a routerLink="/who-we-are" routerLinkActive="active-link" (click)="closeMobileMenu()"
               class="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Who We Are</a>
            <a routerLink="/careers" routerLinkActive="active-link" (click)="closeMobileMenu()"
               class="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Careers</a>
            <a routerLink="/contact" routerLinkActive="active-link" (click)="closeMobileMenu()"
               class="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Contact</a>
          </div>
          <div class="mt-3 border-t border-white/10 pt-3">
            <a
              routerLink="/contact"
              (click)="closeMobileMenu()"
              class="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Start a Project
            </a>
          </div>
        </div>
      }
    </nav>
    <div class="pt-16 flex flex-col min-h-screen">
      <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
        <router-outlet />
      </main>
      <app-footer />
    </div>
    @if (errorHandlerService.errorSignal()) {
      <app-error-notification />
    }
    @defer (when gameState.active()) {
      @if (gameState.active()) {
        <app-rocket-game-overlay />
      }
    }
  `,
  styles: [`
    .active-link {
      @apply text-indigo-300 bg-indigo-500/15 ring-1 ring-indigo-400/25;
    }
  `],
})
export class AppComponent implements OnInit {
  readonly errorHandlerService = inject(ErrorHandlerService);
  readonly gameState = inject(GameStateService);
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);
  readonly mobileMenuOpen = signal(false);

  ngOnInit(): void {
    this.seo.init();
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd)
    ).subscribe(() => {
      this.mobileMenuOpen.set(false);
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(open => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  toggleGame(event: MouseEvent): void {
    if (this.gameState.active()) {
      this.gameState.active.set(false);
      this.gameState.showStartScreen.set(false);
      return;
    }
    this.gameState.spawnCoords.set({ x: event.clientX, y: event.clientY });
    this.gameState.showStartScreen.set(false);
    this.gameState.active.set(true);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.mobileMenuOpen()) {
      this.mobileMenuOpen.set(false);
    }
  }
}
