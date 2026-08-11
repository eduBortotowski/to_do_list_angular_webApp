import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task-item" [class.completed]="task().completed" [attr.data-priority]="task().priority">
      <button
        class="check-btn"
        (click)="toggle.emit(task().id)"
        [attr.aria-label]="task().completed ? 'Desmarcar tarefa' : 'Marcar como concluída'"
        type="button">
        <div class="check-circle">
          <svg *ngIf="task().completed" class="check-icon" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7l3.5 3.5 5.5-6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </button>

      <div class="task-content">
        <span class="task-title">{{ task().title }}</span>
        <div class="task-meta">
          <span class="priority-tag" [attr.data-priority]="task().priority">
            {{ priorityLabel() }}
          </span>
          <span class="task-time">
            {{ task().completed && task().completedAt
              ? '✓ ' + (task().completedAt | date:'HH:mm')
              : (task().createdAt | date:'HH:mm') }}
          </span>
        </div>
      </div>

      <button
        class="delete-btn"
        (click)="delete.emit(task().id)"
        aria-label="Remover tarefa"
        type="button">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2 4h12M6 4V2.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5V4M5.5 7v5M8 7v5M10.5 7v5M3.5 4l1 9.5a.5.5 0 0 0 .5.5h6a.5.5 0 0 0 .5-.5L13 4"
            stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  `,
  styleUrl: './task-item.component.scss'
})
export class TaskItemComponent {
  readonly task = input.required<Task>();
  readonly toggle = output<string>();
  readonly delete = output<string>();

  priorityLabel(): string {
    const map = { low: '● Baixa', medium: '● Média', high: '● Alta' };
    return map[this.task().priority];
  }
}
