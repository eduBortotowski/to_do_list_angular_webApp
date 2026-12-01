import { Injectable } from '@angular/core';
import { TaskItem, TaskPriority, TaskStatus } from '../models/task';

export const TASK_STORAGE_KEY = 'my-daily-tasks.tasks.v1';

const PRIORITIES: ReadonlySet<TaskPriority> = new Set(['low', 'medium', 'high']);
const STATUSES: ReadonlySet<TaskStatus> = new Set(['pending', 'executing', 'finished']);

@Injectable({
  providedIn: 'root',
})
export class TaskStorageService {
  load(): TaskItem[] {
    try {
      const raw = localStorage.getItem(TASK_STORAGE_KEY);
      if (!raw) {
        return [];
      }

      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed.filter((item): item is TaskItem => this.isTaskItem(item));
    } catch {
      return [];
    }
  }

  save(tasks: TaskItem[]): void {
    try {
      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Quota or privacy mode: keep the app usable without persistence.
    }
  }

  clear(): void {
    try {
      localStorage.removeItem(TASK_STORAGE_KEY);
    } catch {
      // Ignore storage access failures.
    }
  }

  private isTaskItem(value: unknown): value is TaskItem {
    if (!value || typeof value !== 'object') {
      return false;
    }

    const task = value as Partial<TaskItem>;

    return (
      typeof task.id === 'string' &&
      typeof task.title === 'string' &&
      typeof task.description === 'string' &&
      typeof task.timeLabel === 'string' &&
      typeof task.priority === 'string' &&
      typeof task.status === 'string' &&
      PRIORITIES.has(task.priority) &&
      STATUSES.has(task.status)
    );
  }
}
