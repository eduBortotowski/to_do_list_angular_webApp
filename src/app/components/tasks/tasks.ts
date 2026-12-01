import { Component, computed, input } from '@angular/core';
import { TaskPriority, TaskStatus } from '../../models/task';
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '../../models/task-labels';

export type { TaskPriority, TaskStatus };

@Component({
  imports: [],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
  readonly title = input.required<string>();
  readonly description = input<string>('');
  readonly priority = input<TaskPriority>('medium');
  readonly status = input<TaskStatus>('pending');
  readonly timeLabel = input<string>('');

  protected readonly priorityLabel = TASK_PRIORITY_LABELS;
  protected readonly statusLabel = TASK_STATUS_LABELS;

  protected readonly isFinished = computed(() => this.status() === 'finished');

  protected readonly ariaLabel = computed(() => {
    const statusText = this.statusLabel[this.status()].toLowerCase();
    return `${this.title()} (${statusText})`;
  });
}
