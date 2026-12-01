import { Component, effect, HostListener, input, output } from '@angular/core';
import { TaskItem, TaskStatus } from '../../models/task';
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '../../models/task-labels';

export interface TaskStatusChange {
  taskId: string;
  status: TaskStatus;
}

@Component({
  imports: [],
  selector: 'app-task-detail-modal',
  styleUrl: './task-detail-modal.css',
  templateUrl: './task-detail-modal.html',
})
export class TaskDetailModal {
  readonly task = input.required<TaskItem>();
  readonly closed = output<void>();
  readonly statusChange = output<TaskStatusChange>();

  protected readonly priorityLabel = TASK_PRIORITY_LABELS;
  protected readonly statusLabel = TASK_STATUS_LABELS;
  protected readonly statusOptions: ReadonlyArray<TaskStatus> = [
    'pending',
    'executing',
    'finished',
  ];

  constructor() {
    effect((onCleanup) => {
      this.task();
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

  protected onStatusSelect(status: TaskStatus): void {
    if (status === this.task().status) {
      return;
    }

    this.statusChange.emit({
      taskId: this.task().id,
      status,
    });
  }
}
