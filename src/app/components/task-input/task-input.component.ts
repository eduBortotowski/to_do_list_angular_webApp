import { Component, inject, signal, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { TaskPriority } from '../../models/task.model';

@Component({
  selector: 'app-task-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="task-input-container">
      <div class="input-card" [class.shake]="shaking()">
        <div class="priority-selector">
          <button
            *ngFor="let p of priorities"
            class="priority-btn"
            [class.active]="selectedPriority() === p.value"
            [attr.data-priority]="p.value"
            (click)="selectPriority(p.value)"
            [title]="p.label"
            type="button">
            <span class="priority-dot"></span>
            <span class="priority-label">{{ p.label }}</span>
          </button>
        </div>

        <div class="input-row">
          <input
            #taskInput
            type="text"
            class="task-input"
            [(ngModel)]="taskTitle"
            (keydown.enter)="addTask()"
            placeholder="Adicionar nova tarefa..."
            maxlength="100"
            autocomplete="off"
            autocorrect="off"
            spellcheck="false"
          />
          <button
            class="add-btn"
            (click)="addTask()"
            [disabled]="!taskTitle.trim()"
            type="button"
            aria-label="Adicionar tarefa">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="11" r="10" fill="url(#addGrad)" />
              <path d="M11 7v8M7 11h8" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
              <defs>
                <linearGradient id="addGrad" x1="0" y1="0" x2="22" y2="22">
                  <stop offset="0%" stop-color="#7c3aed"/>
                  <stop offset="100%" stop-color="#4f46e5"/>
                </linearGradient>
              </defs>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrl: './task-input.component.scss'
})
export class TaskInputComponent {
  private taskService = inject(TaskService);

  @ViewChild('taskInput') taskInputRef!: ElementRef<HTMLInputElement>;

  taskTitle = '';
  selectedPriority = signal<TaskPriority>('medium');
  shaking = signal(false);

  priorities: { value: TaskPriority; label: string }[] = [
    { value: 'low', label: 'Baixa' },
    { value: 'medium', label: 'Média' },
    { value: 'high', label: 'Alta' },
  ];

  selectPriority(p: TaskPriority): void {
    this.selectedPriority.set(p);
  }

  addTask(): void {
    if (!this.taskTitle.trim()) {
      this.triggerShake();
      return;
    }
    this.taskService.addTask(this.taskTitle.trim(), this.selectedPriority());
    this.taskTitle = '';
    this.selectedPriority.set('medium');
    this.taskInputRef?.nativeElement.focus();
  }

  private triggerShake(): void {
    this.shaking.set(true);
    setTimeout(() => this.shaking.set(false), 500);
  }
}
