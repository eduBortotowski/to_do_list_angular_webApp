import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { TaskInputComponent } from './components/task-input/task-input.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { FooterStatsComponent } from './components/footer-stats/footer-stats.component';
import { NotificationBannerComponent } from './components/notification-banner/notification-banner.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    TaskInputComponent,
    TaskListComponent,
    FooterStatsComponent,
    NotificationBannerComponent,
  ],
  template: `
    <div class="app-shell">
      <div class="bg-orbs">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
      </div>
      <main class="app-card">
        <app-header />
        <app-notification-banner />
        <app-task-input />
        <app-task-list />
        <app-footer-stats />
      </main>
    </div>
  `,
  styleUrl: './app.scss'
})
export class App {}
