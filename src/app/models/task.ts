export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'executing' | 'finished';

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  timeLabel: string;
}
