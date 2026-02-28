/**
 * Task-related type definitions and interfaces.
 * These models represent the core domain objects for the task management system.
 */

/** Possible statuses for a task */
export type TaskStatus = 'todo' | 'in_progress' | 'done';

/** Priority levels for a task */
export type TaskPriority = 'high' | 'medium' | 'low';

/** Display labels for task statuses */
export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
};

/** Display labels for task priorities */
export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

/** Colors associated with task priorities */
export const TASK_PRIORITY_COLORS: Record<TaskPriority, string> = {
  high: '#D32F2F',
  medium: '#FF6F00',
  low: '#388E3C',
};

/** Colors associated with task statuses */
export const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  todo: '#1976D2',
  in_progress: '#FF6F00',
  done: '#388E3C',
};

/**
 * Represents a user who can be assigned to tasks.
 */
export interface Assignee {
  id: string;
  name: string;
  avatar: string;
  email: string;
}

/**
 * Represents a task in the task management system.
 */
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  isOverdue?: boolean;
  completedAt?: string;
  assignee: Assignee;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * API response shape for tasks endpoint.
 */
export interface TasksResponse {
  tasks: Task[];
  meta: {
    totalCount: number;
    lastUpdated: string;
  };
}

/**
 * Payload for creating a new task (id and timestamps are server-generated).
 */
export interface CreateTaskPayload {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assignee: Assignee;
  tags: string[];
}

/**
 * Payload for updating an existing task.
 */
export interface UpdateTaskPayload extends Partial<CreateTaskPayload> {
  id: string;
  isOverdue?: boolean;
  completedAt?: string;
}
