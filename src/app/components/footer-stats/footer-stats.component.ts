import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-footer-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer-stats" *ngIf="taskService.totalCount() > 0">
      <!-- Progress Bar -->
      <div class="progress-container">
        <div class="progress-bar">
          <div
            class="progress-fill"
            [style.width.%]="taskService.progressPercent()"
            [class.complete]="taskService.progressPercent() === 100">
          </div>
        </div>
        <span class="progress-text">
          {{ taskService.completedCount() }}/{{ taskService.totalCount() }} concluídas
        </span>
      </div>

      <!-- Clear Button -->
      <button
        class="clear-btn"
        *ngIf="taskService.completedCount() > 0"
        (click)="clearCompleted()"
        type="button">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 3.5h10M5 3.5V2a.5.5 0 0 1 .5-.5h3A.5.5 0 0 1 9 2v1.5M3.5 3.5l1 8.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5l1-8.5"
            stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Limpar concluídas
      </button>
    </footer>
  `,
  styleUrl: './footer-stats.component.scss'
})
export class FooterStatsComponent {
  readonly taskService = inject(TaskService);

  clearCompleted(): void {
    this.taskService.clearCompleted();
  }
}
