/**
 * Activity feed model for tracking task changes.
 */

/** Types of task activity events */
export type ActivityType = 'created' | 'updated' | 'completed' | 'deleted' | 'status_changed' | 'assigned';

/**
 * Represents a single activity event in the task management system.
 */
export interface Activity {
  id: string;
  taskId: string;
  taskTitle: string;
  type: ActivityType;
  description: string;
  user: string;
  timestamp: string;
}

/** Display icons for activity types */
export const ACTIVITY_ICONS: Record<ActivityType, string> = {
  created: 'add_circle',
  updated: 'edit',
  completed: 'check_circle',
  deleted: 'delete',
  status_changed: 'swap_horiz',
  assigned: 'person_add',
};

/** Display colors for activity types */
export const ACTIVITY_COLORS: Record<ActivityType, string> = {
  created: '#1976D2',
  updated: '#FF6F00',
  completed: '#388E3C',
  deleted: '#D32F2F',
  status_changed: '#7B1FA2',
  assigned: '#0097A7',
};
