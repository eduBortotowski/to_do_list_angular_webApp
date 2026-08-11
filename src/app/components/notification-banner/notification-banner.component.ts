import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notification-banner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="notif-banner" *ngIf="showBanner()">
      <div class="notif-content">
        <div class="notif-icon">🔔</div>
        <div class="notif-text">
          <p class="notif-title">Ativar lembretes?</p>
          <p class="notif-sub">Receba um aviso diário para não esquecer suas tarefas.</p>
        </div>
      </div>
      <div class="notif-actions">
        <div class="time-picker" *ngIf="showTimePicker()">
          <label class="time-label">Lembrar às</label>
          <input
            type="time"
            class="time-input"
            [(ngModel)]="reminderTime"
          />
          <button class="confirm-btn" (click)="confirmReminder()" type="button">Confirmar</button>
        </div>
        <div class="notif-buttons" *ngIf="!showTimePicker()">
          <button class="allow-btn" (click)="requestPermission()" type="button">Ativar</button>
          <button class="dismiss-btn" (click)="dismiss()" type="button">Agora não</button>
        </div>
      </div>
    </div>

    <div class="notif-granted" *ngIf="isGranted() && reminderSet()">
      <span>🔔 Lembrete às {{ reminderTime }}</span>
      <button class="change-btn" (click)="showBanner.set(true); showTimePicker.set(true)" type="button">Alterar</button>
    </div>
  `,
  styleUrl: './notification-banner.component.scss'
})
export class NotificationBannerComponent implements OnInit {
  private notifService = inject(NotificationService);

  showBanner = signal(false);
  showTimePicker = signal(false);
  isGranted = signal(false);
  reminderSet = signal(false);
  reminderTime = '09:00';

  ngOnInit(): void {
    if (!this.notifService.isSupported) return;
    const perm = this.notifService.permission();
    if (perm === 'granted') {
      this.isGranted.set(true);
      const saved = localStorage.getItem('my_day_reminder_time');
      if (saved) {
        this.reminderTime = saved;
        this.reminderSet.set(true);
        this.scheduleFromSaved();
      }
    } else if (perm === 'default') {
      const dismissed = localStorage.getItem('my_day_notif_dismissed');
      if (!dismissed) {
        setTimeout(() => this.showBanner.set(true), 1500);
      }
    }
  }

  async requestPermission(): Promise<void> {
    const result = await this.notifService.requestPermission();
    if (result === 'granted') {
      this.isGranted.set(true);
      this.showTimePicker.set(true);
    } else {
      this.dismiss();
    }
  }

  confirmReminder(): void {
    const [hour, minute] = this.reminderTime.split(':').map(Number);
    this.notifService.scheduleDailyReminder(hour, minute);
    localStorage.setItem('my_day_reminder_time', this.reminderTime);
    this.reminderSet.set(true);
    this.showBanner.set(false);
    this.showTimePicker.set(false);
    this.notifService.showNotification(
      '✅ Lembrete configurado!',
      `Você receberá um aviso diário às ${this.reminderTime}.`
    );
  }

  dismiss(): void {
    this.showBanner.set(false);
    localStorage.setItem('my_day_notif_dismissed', '1');
  }

  private scheduleFromSaved(): void {
    const [hour, minute] = this.reminderTime.split(':').map(Number);
    this.notifService.scheduleDailyReminder(hour, minute);
  }
}
