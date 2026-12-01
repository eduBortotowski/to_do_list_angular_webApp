import { Component, effect, HostListener, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

export interface TaskCreatePayload {
  title: string;
  description: string;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-task-create-modal',
  styleUrl: './task-create-modal.css',
  templateUrl: './task-create-modal.html',
})
export class TaskCreateModal {
  readonly closed = output<void>();
  readonly saved = output<TaskCreatePayload>();

  private readonly formBuilder = inject(FormBuilder);

  protected readonly form = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(120)]],
    description: ['', [Validators.maxLength(2000)]],
  });

  protected submitted = false;

  constructor() {
    effect((onCleanup) => {
      document.body.style.overflow = 'hidden';

      onCleanup(() => {
        document.body.style.overflow = '';
      });
    });
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.close();
  }

  protected close(): void {
    this.closed.emit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  protected onSubmit(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.saved.emit({
      title: value.title.trim(),
      description: value.description.trim(),
    });
  }

  protected get titleInvalid(): boolean {
    const control = this.form.controls.title;
    return control.invalid && (control.touched || this.submitted);
  }
}
