import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="app-header">
      <div class="header-top">
        <div class="app-brand">
          <div class="brand-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="url(#brandGrad)"/>
              <path d="M8 14l4 4 8-8" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <defs>
                <linearGradient id="brandGrad" x1="0" y1="0" x2="28" y2="28">
                  <stop offset="0%" stop-color="#7c3aed"/>
                  <stop offset="100%" stop-color="#4f46e5"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span class="app-name">My Day</span>
        </div>
        <div class="pending-badge" [class.has-tasks]="pendingCount() > 0">
          <span class="badge-number">{{ pendingCount() }}</span>
          <span class="badge-label">pendente{{ pendingCount() !== 1 ? 's' : '' }}</span>
        </div>
      </div>
      <div class="header-date">
        <span class="date-weekday">{{ weekday }}</span>
          <span class="date-full">{{ fullDate }}</span>
      </div>
      <div class="header-greeting">
        <span>{{ greeting }}</span>
      </div>
    </header>
  `,
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  private taskService = inject(TaskService);
  readonly pendingCount = this.taskService.pendingCount;

  today = new Date();
  weekday = '';
  fullDate = '';
  greeting = '';

  ngOnInit(): void {
    this.weekday = this.today.toLocaleDateString('pt-BR', { weekday: 'long' });
    this.weekday = this.weekday.charAt(0).toUpperCase() + this.weekday.slice(1);
    this.fullDate = this.today.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
    const hour = this.today.getHours();
    if (hour < 12) this.greeting = 'Bom dia! ☀️ Vamos começar?';
    else if (hour < 18) this.greeting = 'Boa tarde! 🌤️ Em que estamos?';
    else this.greeting = 'Boa noite! 🌙 Confira o progresso.';
  }
}
