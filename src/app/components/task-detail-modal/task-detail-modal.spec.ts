import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskItem } from '../../models/task';
import { TaskDetailModal } from './task-detail-modal';

describe('TaskDetailModal', () => {
  let component: TaskDetailModal;
  let fixture: ComponentFixture<TaskDetailModal>;

  const task: TaskItem = {
    id: '10',
    title: 'Detailed task',
    description: 'Full task description for the modal.',
    priority: 'high',
    status: 'pending',
    timeLabel: '09:30',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskDetailModal],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDetailModal);
    fixture.componentRef.setInput('task', task);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render full task details', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.task-modal__title')?.textContent).toContain('Detailed task');
    expect(compiled.querySelector('.task-modal__description')?.textContent).toContain(
      'Full task description for the modal.',
    );
    expect(compiled.querySelector('.task-modal__priority')?.textContent).toContain('High');
    expect(compiled.querySelector('.task-modal__status')?.textContent).toContain('Pending');
    expect(compiled.querySelector('.task-modal__time')?.textContent).toContain('09:30');
  });

  it('should emit closed when close button is clicked', () => {
    const closedSpy = vi.fn();
    component.closed.subscribe(closedSpy);

    const closeButton = (fixture.nativeElement as HTMLElement).querySelector(
      '.task-modal__close',
    ) as HTMLButtonElement;
    closeButton.click();

    expect(closedSpy).toHaveBeenCalledTimes(1);
  });

  it('should emit closed when backdrop is clicked', () => {
    const closedSpy = vi.fn();
    component.closed.subscribe(closedSpy);

    const backdrop = (fixture.nativeElement as HTMLElement).querySelector(
      '.task-modal-backdrop',
    ) as HTMLElement;
    backdrop.click();

    expect(closedSpy).toHaveBeenCalledTimes(1);
  });

  it('should emit statusChange when another status is selected', () => {
    const statusChangeSpy = vi.fn();
    component.statusChange.subscribe(statusChangeSpy);

    const executingOption = (fixture.nativeElement as HTMLElement).querySelector(
      '.task-modal__status-option[data-status="executing"]',
    ) as HTMLButtonElement;
    executingOption.click();

    expect(statusChangeSpy).toHaveBeenCalledWith({
      taskId: '10',
      status: 'executing',
    });
  });

  it('should not emit statusChange when the current status is selected again', () => {
    const statusChangeSpy = vi.fn();
    component.statusChange.subscribe(statusChangeSpy);

    const pendingOption = (fixture.nativeElement as HTMLElement).querySelector(
      '.task-modal__status-option[data-status="pending"]',
    ) as HTMLButtonElement;
    pendingOption.click();

    expect(statusChangeSpy).not.toHaveBeenCalled();
  });
});
