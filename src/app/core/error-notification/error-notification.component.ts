import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { ErrorHandlerService } from '../error-handler.service';

@Component({
  selector: 'app-error-notification',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (errorHandlerService.errorSignal(); as error) {
      <div class="fixed top-4 right-4 z-50 max-w-sm rounded-lg border border-red-500/30 bg-red-900/80 p-4 text-white shadow-lg backdrop-blur-glass" role="alert">
        <div class="flex items-start justify-between gap-3">
          <p class="text-sm">{{ error.message }}</p>
          <button
            type="button"
            (click)="dismiss()"
            class="shrink-0 rounded p-0.5 text-red-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Dismiss error"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    }
  `,
})
export class ErrorNotificationComponent {
  readonly errorHandlerService = inject(ErrorHandlerService);

  dismiss(): void {
    this.errorHandlerService.clearError();
  }
}
