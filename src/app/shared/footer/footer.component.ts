import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="relative bg-slate-950/60 border-t border-white/10 mt-auto" style="min-height:320px">
      <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <!-- Brand -->
          <div class="col-span-1 sm:col-span-2 lg:col-span-1">
            <a routerLink="/" class="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
              <img
                src="/compufy-logo.webp"
                alt=""
                width="32"
                height="31"
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                class="h-8 w-8 rounded-lg object-contain ring-1 ring-white/15 bg-slate-900/80 p-0.5"
              />
              <span>Compufy <span class="text-indigo-400 font-semibold ml-0.5">Technology</span></span>
            </a>
            <p class="mt-3 text-slate-400 text-sm leading-relaxed">
              Engineering secure, multi-tenant web, mobile, and cloud platforms built to scale.
            </p>
            <div class="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
              Accepting new projects
            </div>
          </div>

          <!-- Company -->
          <div>
            <h2 class="text-white text-xs font-semibold uppercase tracking-widest mb-3 sm:mb-4">Company</h2>
            <ul class="space-y-0.5 sm:space-y-1.5">
              <li><a routerLink="/who-we-are" class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Who We Are</a></li>
              <li><a routerLink="/services" class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Services</a></li>
              <li><a routerLink="/careers" class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Careers</a></li>
              <li><a routerLink="/ai-approach" class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">AI Approach</a></li>
            </ul>
          </div>

          <!-- Support -->
          <div>
            <h2 class="text-white text-xs font-semibold uppercase tracking-widest mb-3 sm:mb-4">Connect</h2>
            <ul class="space-y-0.5 sm:space-y-1.5">
              <li><a routerLink="/contact" class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Contact Us</a></li>
              <li>
                <a href="mailto:compufykanpur@gmail.com"
                   class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-brand-accent text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
                  compufykanpur&#64;gmail.com
                </a>
              </li>
              <li class="flex min-h-[44px] sm:min-h-0 items-center text-slate-400 text-sm">Kanpur, Uttar Pradesh, India</li>
              <li>
                <a
                  href="https://www.linkedin.com/in/avnishy84/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-brand-accent text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  LinkedIn (CTO)
                </a>
                <!-- TODO: Add official Compufy Technology company social URLs (LinkedIn, GitHub, X) once created -->
              </li>
            </ul>
          </div>

          <!-- Legal -->
          <div>
            <h2 class="text-white text-xs font-semibold uppercase tracking-widest mb-3 sm:mb-4">Legal</h2>
            <ul class="space-y-0.5 sm:space-y-1.5">
              <li><a routerLink="/privacy-policy" class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Privacy Policy</a></li>
              <li><a routerLink="/terms-of-service" class="inline-flex min-h-[44px] sm:min-h-0 items-center text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        <div class="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p class="text-slate-400 text-xs">
            &copy; {{ year }} Compufy Technology. All rights reserved.
          </p>

          <!-- Easter egg: subtle gamepad icon — navigates to the 404 game page -->
          <a
            routerLink="/404-game"
            title="Play 404 mini-game"
            class="group flex h-11 w-11 items-center justify-center rounded-lg border border-white/5 bg-white/5 text-slate-400 transition-all duration-200 hover:border-indigo-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:h-9 sm:w-9"
            aria-label="Play 404 mini-game"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.959.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z" />
            </svg>
          </a>
        </div>

      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
