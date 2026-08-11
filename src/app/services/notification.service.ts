import { Injectable, signal } from '@angular/core';

export type NotificationPermission = 'default' | 'granted' | 'denied';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly permission = signal<NotificationPermission>(
    typeof Notification !== 'undefined'
      ? (Notification.permission as NotificationPermission)
      : 'default'
  );

  readonly isSupported = typeof Notification !== 'undefined' && 'serviceWorker' in navigator;

  async requestPermission(): Promise<NotificationPermission> {
    if (!this.isSupported) return 'denied';
    const result = await Notification.requestPermission();
    this.permission.set(result as NotificationPermission);
    return result as NotificationPermission;
  }

  async scheduleReminder(title: string, body: string, delayMs: number): Promise<void> {
    if (this.permission() !== 'granted') return;
    setTimeout(() => {
      this.showNotification(title, body);
    }, delayMs);
  }

  showNotification(title: string, body: string): void {
    if (this.permission() !== 'granted') return;
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification(title, {
          body,
          icon: '/icons/icon-192x192.png',
          badge: '/icons/icon-72x72.png',
          tag: 'my-day-reminder',
          data: { url: '/' },
        } as any);
      }).catch(() => {
        new Notification(title, { body, icon: '/icons/icon-192x192.png' });
      });
    } else {
      new Notification(title, { body, icon: '/icons/icon-192x192.png' });
    }
  }

  scheduleDailyReminder(hour: number, minute: number): void {
    const now = new Date();
    const target = new Date(now);
    target.setHours(hour, minute, 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1);
    const delay = target.getTime() - now.getTime();

    setTimeout(() => {
      this.showNotification(
        '📋 My Day – Suas tarefas te aguardam!',
        'Você tem tarefas pendentes para hoje. Que tal dar uma olhada?'
      );
      // Re-schedule for next day
      this.scheduleDailyReminder(hour, minute);
    }, delay);
  }
}
