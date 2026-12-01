import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskCreateModal } from './task-create-modal';

describe('TaskCreateModal', () => {
  let component: TaskCreateModal;
  let fixture: ComponentFixture<TaskCreateModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCreateModal],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCreateModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not emit saved when title is empty', () => {
    const savedSpy = vi.fn();
    component.saved.subscribe(savedSpy);

    component['onSubmit']();

    expect(savedSpy).not.toHaveBeenCalled();
    expect(component['titleInvalid']).toBe(true);
  });

  it('should emit saved payload when form is valid', () => {
    const savedSpy = vi.fn();
    component.saved.subscribe(savedSpy);

    component['form'].setValue({
      title: '  New task  ',
      description: '  Full description  ',
    });
    component['onSubmit']();

    expect(savedSpy).toHaveBeenCalledWith({
      title: 'New task',
      description: 'Full description',
    });
  });

  it('should emit closed when cancel is requested', () => {
    const closedSpy = vi.fn();
    component.closed.subscribe(closedSpy);

    component['close']();

    expect(closedSpy).toHaveBeenCalledTimes(1);
  });
});
