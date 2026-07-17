import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { LeaveService } from '../../services/leave.service';

// Custom validator for date range
function dateRangeValidator(control: AbstractControl): ValidationErrors | null {
  const startDate = control.get('startDate')?.value;
  const endDate = control.get('endDate')?.value;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isBeforeToday = (value: unknown): boolean => {
    if (!value || typeof value === 'string' && value.trim() === '') {
      return false;
    }

    if (value instanceof Date) {
      const date = new Date(value);
      date.setHours(0, 0, 0, 0);
      return date < today;
    }

    const date = new Date(value as string | number | Date);
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  if (startDate && isBeforeToday(startDate)) {
    return { pastDate: true };
  }

  if (endDate && isBeforeToday(endDate)) {
    return { pastDate: true };
  }

  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (start > end) {
      return { invalidDateRange: true };
    }
  }
  return null;
}

@Component({
  selector: 'app-leave-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './leave-form.html',
  styleUrl: './leave-form.scss'
})
export class LeaveFormComponent {
  constructor(private leaveService: LeaveService) {}
  private fb = inject(FormBuilder);

  isSubmitting = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;
  readonly minDate = new Date();

  form = this.fb.nonNullable.group(
    {
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(3)]],
      employeeId: ['', [Validators.required, Validators.minLength(3)]]
    },
    { validators: dateRangeValidator }
  );

  getErrorMessage(fieldName: string): string {
    const control = this.form.get(fieldName);
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    if (control.errors['required']) {
      return `${this.formatFieldName(fieldName)} is required`;
    }
    if (control.errors['minlength']) {
      return `${this.formatFieldName(fieldName)} must be at least ${control.errors['minlength'].requiredLength} characters`;
    }
    return '';
  }

  getFormError(): string {
    if (this.form.hasError('pastDate')) {
      return 'Start date and end date cannot be in the past';
    }
    if (this.form.hasError('invalidDateRange')) {
      return 'Start date must be before or equal to end date';
    }
    return '';
  }

  private formatFieldName(fieldName: string): string {
    return fieldName
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;
    this.successMessage = null;

    const request = this.form.getRawValue();

    this.leaveService.submit(request).subscribe({
      next: () => {
        this.successMessage = 'Leave request submitted successfully!';
        this.form.reset();
        this.isSubmitting = false;
        setTimeout(() => (this.successMessage = null), 5000);
      },
      error: (error) => {
        this.errorMessage = error?.error?.message || 'Failed to submit leave request. Please try again.';
        this.isSubmitting = false;
      }
    });
  }
}