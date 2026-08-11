import { Injectable, signal, computed } from '@angular/core';
import { Task, TaskPriority } from '../models/task.model';

const STORAGE_KEY = 'my_day_tasks';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private _tasks = signal<Task[]>(this.loadFromStorage());

  // Public signals
  readonly tasks = this._tasks.asReadonly();

  readonly pendingTasks = computed(() =>
    this._tasks().filter(t => !t.completed).sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority] ||
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    })
  );

  readonly completedTasks = computed(() =>
    this._tasks().filter(t => t.completed).sort((a, b) =>
      new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime()
    )
  );

  readonly totalCount = computed(() => this._tasks().length);
  readonly completedCount = computed(() => this._tasks().filter(t => t.completed).length);
  readonly pendingCount = computed(() => this._tasks().filter(t => !t.completed).length);
  readonly progressPercent = computed(() => {
    const total = this.totalCount();
    return total === 0 ? 0 : Math.round((this.completedCount() / total) * 100);
  });

  addTask(title: string, priority: TaskPriority = 'medium'): Task {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: new Date(),
      priority,
    };
    this._tasks.update(tasks => [newTask, ...tasks]);
    this.saveToStorage();
    return newTask;
  }

  toggleTask(id: string): void {
    this._tasks.update(tasks =>
      tasks.map(t =>
        t.id === id
          ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date() : undefined }
          : t
      )
    );
    this.saveToStorage();
  }

  deleteTask(id: string): void {
    this._tasks.update(tasks => tasks.filter(t => t.id !== id));
    this.saveToStorage();
  }

  clearCompleted(): void {
    this._tasks.update(tasks => tasks.filter(t => !t.completed));
    this.saveToStorage();
  }

  private loadFromStorage(): Task[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Task[];
      return parsed.map(t => ({
        ...t,
        createdAt: new Date(t.createdAt),
        completedAt: t.completedAt ? new Date(t.completedAt) : undefined,
      }));
    } catch {
      return [];
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this._tasks()));
  }
}
