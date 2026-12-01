import { TestBed } from '@angular/core/testing';
import { TaskItem } from '../models/task';
import { TASK_STORAGE_KEY, TaskStorageService } from './task-storage.service';

describe('TaskStorageService', () => {
  let service: TaskStorageService;

  const sampleTask: TaskItem = {
    id: '1',
    title: 'Persisted task',
    description: 'Stored in localStorage',
    priority: 'medium',
    status: 'pending',
    timeLabel: '10:00',
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskStorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return an empty list when storage is empty', () => {
    expect(service.load()).toEqual([]);
  });

  it('should save and load tasks', () => {
    service.save([sampleTask]);

    expect(service.load()).toEqual([sampleTask]);
    expect(localStorage.getItem(TASK_STORAGE_KEY)).toContain('Persisted task');
  });

  it('should ignore invalid stored payloads', () => {
    localStorage.setItem(TASK_STORAGE_KEY, '{"broken":true}');
    expect(service.load()).toEqual([]);

    localStorage.setItem(
      TASK_STORAGE_KEY,
      JSON.stringify([{ id: 1, title: 'bad', status: 'unknown' }]),
    );
    expect(service.load()).toEqual([]);
  });

  it('should clear stored tasks', () => {
    service.save([sampleTask]);
    service.clear();

    expect(localStorage.getItem(TASK_STORAGE_KEY)).toBeNull();
    expect(service.load()).toEqual([]);
  });
});
