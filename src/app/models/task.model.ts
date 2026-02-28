/**
 * Task management data models
 * Defines the core interfaces and types for the task management system
 */

/**
 * Possible status values for a task
 */
export type TaskStatus = 'todo' | 'in_progress' | 'done';

/**
 * Priority levels for tasks
 */
export type TaskPriority = 'high' | 'medium' | 'low';

/**
 * User assigned to a task
 */
export interface Assignee {
  id: string;
  name: string;
  avatar: string;
  email: string;
}

/**
 * Complete task entity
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
 * Response structure for tasks API endpoint
 */
export interface TasksResponse {
  tasks: Task[];
  meta: {
    totalCount: number;
    lastUpdated: string;
  };
}

/**
 * Form data for creating/editing tasks
 */
export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assigneeId: string;
  tags: string[];
}

/**
 * Filters for task list
 */
export interface TaskFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  assigneeId?: string;
  searchQuery?: string;
}
