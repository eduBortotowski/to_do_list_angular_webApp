import { Component, DestroyRef, inject, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  readonly addTask = output<void>();

  real_time = signal(new Date());

  constructor() {
    const id = setInterval(() => this.real_time.set(new Date()), 60_000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }

  protected onAddTask(): void {
    this.addTask.emit();
  }
}
