import { Component, computed, effect, inject, signal } from '@angular/core';
import { TaskItem, TaskStatus } from '../../models/task';
import { TaskStorageService } from '../../services/task-storage.service';
import { TaskCreateModal, TaskCreatePayload } from '../task-create-modal/task-create-modal';
import { TaskDetailModal, TaskStatusChange } from '../task-detail-modal/task-detail-modal';
import { Tasks } from '../tasks/tasks';

@Component({
  imports: [Tasks, TaskDetailModal, TaskCreateModal],
  selector: 'app-section-one',
  styleUrl: './section-one.css',
  templateUrl: './section-one.html',
})
export class SectionOne {
  private readonly taskStorage = inject(TaskStorageService);

  protected readonly columns: ReadonlyArray<{
    status: TaskStatus;
    title: string;
    modifier: string;
  }> = [
    { status: 'pending', title: 'Pending', modifier: 'pending' },
    { status: 'executing', title: 'Executing', modifier: 'executing' },
    { status: 'finished', title: 'Finished', modifier: 'finished' },
  ];

  protected readonly tasks = signal<TaskItem[]>(this.taskStorage.load());

  protected readonly draggingTaskId = signal<string | null>(null);
  protected readonly dropTargetStatus = signal<TaskStatus | null>(null);
  protected readonly selectedTaskId = signal<string | null>(null);
  protected readonly isCreateModalOpen = signal(false);

  private suppressTaskClick = false;

  protected readonly tasksByStatus = computed(() => {
    const grouped: Record<TaskStatus, TaskItem[]> = {
      pending: [],
      executing: [],
      finished: [],
    };

    for (const task of this.tasks()) {
      grouped[task.status].push(task);
    }

    return grouped;
  });

  protected readonly selectedTask = computed(() => {
    const selectedId = this.selectedTaskId();
    if (!selectedId) {
      return null;
    }

    return this.tasks().find((task) => task.id === selectedId) ?? null;
  });

  constructor() {
    effect(() => {
      this.taskStorage.save(this.tasks());
    });
  }

  protected countByStatus(status: TaskStatus): number {
    return this.tasksByStatus()[status].length;
  }

  protected openTaskDetails(taskId: string): void {
    if (this.suppressTaskClick) {
      return;
    }

    this.selectedTaskId.set(taskId);
  }

  protected closeTaskDetails(): void {
    this.selectedTaskId.set(null);
  }

  openCreateModal(): void {
    this.closeTaskDetails();
    this.isCreateModalOpen.set(true);
  }

  protected closeCreateModal(): void {
    this.isCreateModalOpen.set(false);
  }

  protected createTask(payload: TaskCreatePayload): void {
    const title = payload.title.trim();
    if (!title) {
      return;
    }

    const now = new Date();
    const timeLabel = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    const newTask: TaskItem = {
      id: crypto.randomUUID(),
      title,
      description: payload.description.trim(),
      priority: 'medium',
      status: 'pending',
      timeLabel,
    };

    this.tasks.update((tasks) => [newTask, ...tasks]);
    this.closeCreateModal();
  }

  protected onDragStart(event: DragEvent, taskId: string): void {
    this.suppressTaskClick = true;
    this.draggingTaskId.set(taskId);

    event.dataTransfer?.setData('text/plain', taskId);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
    }
  }

  protected onDragEnd(): void {
    this.draggingTaskId.set(null);
    this.dropTargetStatus.set(null);

    // Avoid opening the modal from the residual click after drag.
    setTimeout(() => {
      this.suppressTaskClick = false;
    }, 0);
  }

  protected onDragOver(event: DragEvent, status: TaskStatus): void {
    event.preventDefault();

    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'move';
    }

    this.dropTargetStatus.set(status);
  }

  protected onDragLeave(event: DragEvent, status: TaskStatus): void {
    const currentTarget = event.currentTarget as HTMLElement | null;
    const relatedTarget = event.relatedTarget as Node | null;

    if (currentTarget && relatedTarget && currentTarget.contains(relatedTarget)) {
      return;
    }

    if (this.dropTargetStatus() === status) {
      this.dropTargetStatus.set(null);
    }
  }

  protected onDrop(event: DragEvent, status: TaskStatus): void {
    event.preventDefault();

    const taskId = event.dataTransfer?.getData('text/plain') ?? this.draggingTaskId();
    if (taskId) {
      this.moveTask(taskId, status);
    }

    this.draggingTaskId.set(null);
    this.dropTargetStatus.set(null);
  }

  protected moveTask(taskId: string, status: TaskStatus): void {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === taskId ? { ...task, status } : task)),
    );
  }

  protected onTaskStatusChange(change: TaskStatusChange): void {
    this.moveTask(change.taskId, change.status);
  }
}
