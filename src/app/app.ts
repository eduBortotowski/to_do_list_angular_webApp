import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { SectionOne } from './components/section-one/section-one';

@Component({
  imports: [Header, SectionOne],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('todo-list-angular');
}
