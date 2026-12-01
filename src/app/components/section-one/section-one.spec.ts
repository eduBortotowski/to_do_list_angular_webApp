import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskItem } from '../../models/task';
import { TASK_STORAGE_KEY } from '../../services/task-storage.service';
import { SectionOne } from './section-one';

describe('SectionOne', () => {
  let component: SectionOne;
  let fixture: ComponentFixture<SectionOne>;

  const sampleTasks: TaskItem[] = [
    {
      id: '1',
      title: 'Review sprint backlog',
      description: 'Prioritize critical items before the daily.',
      priority: 'high',
      status: 'pending',
      timeLabel: '09:00',
    },
    {
      id: '2',
      title: 'Prepare deploy checklist',
      description: 'Validate environments and rollback plan.',
      priority: 'medium',
      status: 'pending',
      timeLabel: '10:15',
    },
    {
      id: '3',
      title: 'Build dashboard layout',
      description: 'Adjust typography and column visual hierarchy.',
      priority: 'medium',
      status: 'executing',
      timeLabel: '11:30',
    },
    {
      id: '4',
      title: 'Define board structure',
      description: 'Create the Pending, Executing and Finished columns.',
      priority: 'low',
      status: 'finished',
      timeLabel: '08:15',
    },
    {
      id: '5',
      title: 'Choose color palette',
      description: 'Align status and priority tokens.',
      priority: 'low',
      status: 'finished',
      timeLabel: '08:45',
    },
  ];

  const seedTasks = (): void => {
    component['tasks'].set(sampleTasks.map((task) => ({ ...task })));
  };

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [SectionOne],
    }).compileComponents();

    fixture = TestBed.createComponent(SectionOne);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start with an empty task list', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const counts = Array.from(compiled.querySelectorAll('.kanban-column__count')).map((element) =>
      element.textContent?.trim(),
    );

    expect(component['tasks']()).toEqual([]);
    expect(counts).toEqual(['0', '0', '0']);
    expect(compiled.querySelectorAll('app-tasks').length).toBe(0);
  });

  it('should hydrate tasks from localStorage on init', async () => {
    localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(sampleTasks));

    const hydratedFixture = TestBed.createComponent(SectionOne);
    const hydratedComponent = hydratedFixture.componentInstance;
    hydratedFixture.detectChanges();
    await hydratedFixture.whenStable();

    expect(hydratedComponent['tasks']().length).toBe(5);
    expect(hydratedComponent['countByStatus']('pending')).toBe(2);
  });

  it('should persist tasks to localStorage when the list changes', async () => {
    component['createTask']({
      title: 'Persist me',
      description: 'Should be saved locally',
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const stored = JSON.parse(localStorage.getItem(TASK_STORAGE_KEY) ?? '[]') as TaskItem[];
    expect(stored).toHaveLength(1);
    expect(stored[0]?.title).toBe('Persist me');
    expect(stored[0]?.status).toBe('pending');
  });

  it('should render tasks grouped by status', async () => {
    seedTasks();
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const columns = compiled.querySelectorAll('.kanban-column');

    expect(columns[0].querySelectorAll('app-tasks').length).toBe(2);
    expect(columns[1].querySelectorAll('app-tasks').length).toBe(1);
    expect(columns[2].querySelectorAll('app-tasks').length).toBe(2);
  });

  it('should update column counts when task statuses change', async () => {
    seedTasks();
    component['tasks'].update((tasks) =>
      tasks.map((task) => (task.id === '1' ? { ...task, status: 'executing' } : task)),
    );
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const counts = Array.from(compiled.querySelectorAll('.kanban-column__count')).map((element) =>
      element.textContent?.trim(),
    );

    expect(counts).toEqual(['1', '2', '2']);
  });

  it('should move a task to another status and refresh counts', async () => {
    seedTasks();
    component['moveTask']('1', 'finished');
    fixture.detectChanges();
    await fixture.whenStable();

    const movedTask = component['tasks']().find((task) => task.id === '1');
    const compiled = fixture.nativeElement as HTMLElement;
    const counts = Array.from(compiled.querySelectorAll('.kanban-column__count')).map((element) =>
      element.textContent?.trim(),
    );

    expect(movedTask?.status).toBe('finished');
    expect(counts).toEqual(['1', '1', '3']);
  });

  it('should mark drop target while dragging over a column', () => {
    const dragOverEvent = {
      preventDefault: () => undefined,
      dataTransfer: { dropEffect: '' },
    } as unknown as DragEvent;

    component['onDragOver'](dragOverEvent, 'executing');
    expect(component['dropTargetStatus']()).toBe('executing');

    component['onDragEnd']();
    expect(component['dropTargetStatus']()).toBeNull();
    expect(component['draggingTaskId']()).toBeNull();
  });

  it('should update task status when dropped on a column', async () => {
    seedTasks();
    const dropEvent = {
      preventDefault: () => undefined,
      dataTransfer: {
        getData: () => '2',
      },
    } as unknown as DragEvent;

    component['onDrop'](dropEvent, 'executing');
    fixture.detectChanges();
    await fixture.whenStable();

    const movedTask = component['tasks']().find((task) => task.id === '2');
    expect(movedTask?.status).toBe('executing');
    expect(component['draggingTaskId']()).toBeNull();
    expect(component['dropTargetStatus']()).toBeNull();
  });

  it('should open and close the task detail modal', async () => {
    seedTasks();
    component['openTaskDetails']('1');
    fixture.detectChanges();
    await fixture.whenStable();

    let compiled = fixture.nativeElement as HTMLElement;
    expect(component['selectedTask']()?.id).toBe('1');
    expect(compiled.querySelector('app-task-detail-modal')).not.toBeNull();
    expect(compiled.querySelector('.task-modal__title')?.textContent).toContain(
      'Review sprint backlog',
    );

    component['closeTaskDetails']();
    fixture.detectChanges();
    await fixture.whenStable();

    compiled = fixture.nativeElement as HTMLElement;
    expect(component['selectedTask']()).toBeNull();
    expect(compiled.querySelector('app-task-detail-modal')).toBeNull();
  });

  it('should not open modal while a drag interaction is suppressing clicks', () => {
    component['suppressTaskClick'] = true;
    component['openTaskDetails']('1');

    expect(component['selectedTaskId']()).toBeNull();
  });

  it('should open the create task modal', async () => {
    component.openCreateModal();
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(component['isCreateModalOpen']()).toBe(true);
    expect(compiled.querySelector('app-task-create-modal')).not.toBeNull();
  });

  it('should create a pending task and refresh the pending count', async () => {
    component['createTask']({
      title: 'Write form tests',
      description: 'Cover validation and persistence for the new task.',
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const createdTask = component['tasks']().find((task) => task.title === 'Write form tests');
    const compiled = fixture.nativeElement as HTMLElement;
    const counts = Array.from(compiled.querySelectorAll('.kanban-column__count')).map((element) =>
      element.textContent?.trim(),
    );

    expect(createdTask?.status).toBe('pending');
    expect(createdTask?.priority).toBe('medium');
    expect(createdTask?.description).toBe('Cover validation and persistence for the new task.');
    expect(counts).toEqual(['1', '0', '0']);
    expect(component['isCreateModalOpen']()).toBe(false);
    expect(compiled.querySelectorAll('.kanban-column')[0].querySelectorAll('app-tasks').length).toBe(
      1,
    );
  });

  it('should update task status from the detail modal and refresh counts', async () => {
    seedTasks();
    component['openTaskDetails']('1');
    fixture.detectChanges();
    await fixture.whenStable();

    component['onTaskStatusChange']({ taskId: '1', status: 'finished' });
    fixture.detectChanges();
    await fixture.whenStable();

    const movedTask = component['tasks']().find((task) => task.id === '1');
    const compiled = fixture.nativeElement as HTMLElement;
    const counts = Array.from(compiled.querySelectorAll('.kanban-column__count')).map((element) =>
      element.textContent?.trim(),
    );

    expect(movedTask?.status).toBe('finished');
    expect(component['selectedTask']()?.status).toBe('finished');
    expect(counts).toEqual(['1', '1', '3']);
    expect(
      compiled.querySelector('.task-modal__status-option--active')?.getAttribute('data-status'),
    ).toBe('finished');
  });
});
