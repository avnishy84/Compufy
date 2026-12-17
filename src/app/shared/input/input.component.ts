import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-1">
      @if (label()) {
        <label [attr.for]="inputId" class="text-sm font-medium text-slate-300">{{ label() }}</label>
      }
      @if (type() === 'textarea') {
        <textarea
          [id]="inputId"
          [formControl]="control()"
          [placeholder]="placeholder()"
          [attr.aria-invalid]="control().invalid && control().touched ? 'true' : null"
          [attr.aria-describedby]="control().invalid && control().touched ? errorId : null"
          rows="4"
          class="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2.5 text-sm text-white placeholder-slate-400 shadow-inner transition focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"
        ></textarea>
      } @else {
        <input
          [id]="inputId"
          [type]="type()"
          [formControl]="control()"
          [placeholder]="placeholder()"
          [attr.aria-invalid]="control().invalid && control().touched ? 'true' : null"
          [attr.aria-describedby]="control().invalid && control().touched ? errorId : null"
          class="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2.5 text-sm text-white placeholder-slate-400 shadow-inner transition focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"
        />
      }
      @if (control().invalid && control().touched) {
        <span [id]="errorId" class="text-xs text-red-400" role="alert">{{ errorMessage() }}</span>
      }
    </div>
  `,
})
export class InputComponent {
  private static nextId = 0;
  readonly inputId = `app-input-${++InputComponent.nextId}`;
  readonly errorId = `${this.inputId}-error`;

  label = input<string>('');
  control = input.required<FormControl>();
  type = input<string>('text');
  placeholder = input<string>('');

  errorMessage(): string {
    const errors = this.control().errors;
    if (!errors) return '';
    if (errors['required']) return 'This field is required.';
    if (errors['email']) return 'Please enter a valid email address.';
    if (errors['minlength']) return `Minimum ${errors['minlength'].requiredLength} characters required.`;
    if (errors['minLengthTrimmed']) return `Minimum ${errors['minLengthTrimmed'].requiredLength} characters required.`;
    return 'Invalid value.';
  }
}
