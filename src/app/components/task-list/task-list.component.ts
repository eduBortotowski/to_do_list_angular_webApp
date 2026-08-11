import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskItemComponent],
  template: `
    <div class="task-list-container">
      <!-- Empty State -->
      <div class="empty-state" *ngIf="taskService.totalCount() === 0">
        <div class="empty-icon">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="30" fill="url(#emptyGrad)" opacity="0.15"/>
            <path d="M20 32l8 8 16-16" stroke="url(#checkGrad)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <defs>
              <linearGradient id="emptyGrad" x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stop-color="#7c3aed"/>
                <stop offset="100%" stop-color="#4f46e5"/>
              </linearGradient>
              <linearGradient id="checkGrad" x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stop-color="#7c3aed"/>
                <stop offset="100%" stop-color="#c4b5fd"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <p class="empty-title">Nenhuma tarefa ainda</p>
        <p class="empty-sub">Adicione sua primeira tarefa acima ↑</p>
      </div>

      <!-- Pending Tasks Section -->
      <section class="task-section" *ngIf="taskService.pendingTasks().length > 0">
        <div class="section-header">
          <span class="section-title">Pendentes</span>
          <span class="section-count">{{ taskService.pendingCount() }}</span>
        </div>
        <div class="task-items">
          <app-task-item
            *ngFor="let task of taskService.pendingTasks(); trackBy: trackById"
            [task]="task"
            (toggle)="taskService.toggleTask($event)"
            (delete)="taskService.deleteTask($event)"
          />
        </div>
      </section>

      <!-- Completed Tasks Section -->
      <section class="task-section completed-section" *ngIf="taskService.completedTasks().length > 0">
        <div class="section-header" (click)="toggleCompleted()">
          <span class="section-title">Concluídas</span>
          <span class="section-count success">{{ taskService.completedCount() }}</span>
          <span class="collapse-icon" [class.open]="showCompleted">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </div>
        <div class="task-items" *ngIf="showCompleted">
          <app-task-item
            *ngFor="let task of taskService.completedTasks(); trackBy: trackById"
            [task]="task"
            (toggle)="taskService.toggleTask($event)"
            (delete)="taskService.deleteTask($event)"
          />
        </div>
      </section>
    </div>
  `,
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
  readonly taskService = inject(TaskService);
  showCompleted = true;

  toggleCompleted(): void {
    this.showCompleted = !this.showCompleted;
  }

  trackById(_: number, task: { id: string }): string {
    return task.id;
  }
}
