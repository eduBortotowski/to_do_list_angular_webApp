import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tasks } from './tasks';

describe('Tasks', () => {
  let component: Tasks;
  let fixture: ComponentFixture<Tasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tasks],
    }).compileComponents();

    fixture = TestBed.createComponent(Tasks);
    fixture.componentRef.setInput('title', 'Test task');
    fixture.componentRef.setInput('description', 'Task description');
    fixture.componentRef.setInput('priority', 'high');
    fixture.componentRef.setInput('status', 'pending');
    fixture.componentRef.setInput('timeLabel', '09:00');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title, description, priority, status and time', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.task-card__title')?.textContent).toContain('Test task');
    expect(compiled.querySelector('.task-card__description')?.textContent).toContain(
      'Task description',
    );
    expect(compiled.querySelector('.task-card__priority')?.textContent).toContain('High');
    expect(compiled.querySelector('.task-card__status')?.textContent).toContain('Pending');
    expect(compiled.querySelector('.task-card__time')?.textContent).toContain('09:00');
    expect(compiled.querySelector('.task-card')?.getAttribute('data-priority')).toBe('high');
    expect(compiled.querySelector('.task-card')?.getAttribute('data-status')).toBe('pending');
  });

  it('should hide optional fields when they are empty', async () => {
    fixture.componentRef.setInput('description', '');
    fixture.componentRef.setInput('timeLabel', '');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.task-card__description')).toBeNull();
    expect(compiled.querySelector('.task-card__time')).toBeNull();
  });

  it('should expose priority accent through data-priority for each level', async () => {
    const priorities = ['low', 'medium', 'high'] as const;

    for (const priority of priorities) {
      fixture.componentRef.setInput('priority', priority);
      fixture.detectChanges();
      await fixture.whenStable();

      const card = (fixture.nativeElement as HTMLElement).querySelector('.task-card');
      expect(card?.getAttribute('data-priority')).toBe(priority);
    }
  });

  it('should render status feedback for each column status', async () => {
    const cases = [
      { status: 'pending', label: 'Pending', finishedClass: false },
      { status: 'executing', label: 'Executing', finishedClass: false },
      { status: 'finished', label: 'Finished', finishedClass: true },
    ] as const;

    for (const testCase of cases) {
      fixture.componentRef.setInput('status', testCase.status);
      fixture.detectChanges();
      await fixture.whenStable();

      const compiled = fixture.nativeElement as HTMLElement;
      const card = compiled.querySelector('.task-card');

      expect(card?.getAttribute('data-status')).toBe(testCase.status);
      expect(compiled.querySelector('.task-card__status')?.textContent).toContain(testCase.label);
      expect(card?.classList.contains('task-card--finished')).toBe(testCase.finishedClass);
      expect(card?.getAttribute('aria-label')).toContain(testCase.label.toLowerCase());
    }
  });
});
