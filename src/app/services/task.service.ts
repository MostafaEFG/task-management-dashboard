import { Injectable, signal, computed } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject, of } from 'rxjs';
import { catchError, map, retry, delay, tap } from 'rxjs/operators';
import { Task, TasksResponse, TaskFormData, TaskFilters, TaskStatus, Assignee } from '../models';

/**
 * Service for managing tasks
 * Uses signals for reactive state management and HTTP for API calls
 */
@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly API_URL = 'http://localhost:3000';
  
  // Signals for reactive state management
  private tasksSignal = signal<Task[]>([]);
  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);
  private filtersSignal = signal<TaskFilters>({});
  
  // Public readonly signals
  readonly tasks = this.tasksSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  readonly filters = this.filtersSignal.asReadonly();
  
  // Computed signals for derived state
  readonly filteredTasks = computed(() => {
    const tasks = this.tasksSignal();
    const filters = this.filtersSignal();
    
    return tasks.filter(task => {
      if (filters.status && task.status !== filters.status) return false;
      if (filters.priority && task.priority !== filters.priority) return false;
      if (filters.assigneeId && task.assignee.id !== filters.assigneeId) return false;
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        return task.title.toLowerCase().includes(query) || 
               task.description.toLowerCase().includes(query);
      }
      return true;
    });
  });
  
  readonly todoTasks = computed(() => 
    this.filteredTasks().filter(t => t.status === 'todo')
  );
  
  readonly inProgressTasks = computed(() => 
    this.filteredTasks().filter(t => t.status === 'in_progress')
  );
  
  readonly doneTasks = computed(() => 
    this.filteredTasks().filter(t => t.status === 'done')
  );
  
  readonly overdueTasks = computed(() => 
    this.tasksSignal().filter(t => t.isOverdue)
  );
  
  readonly tasksByStatus = computed(() => ({
    todo: this.todoTasks().length,
    in_progress: this.inProgressTasks().length,
    done: this.doneTasks().length
  }));

  readonly allAssignees = computed(() => {
    const assigneeMap = new Map<string, Assignee>();
    this.tasksSignal().forEach(task => {
      if (!assigneeMap.has(task.assignee.id)) {
        assigneeMap.set(task.assignee.id, task.assignee);
      }
    });
    return Array.from(assigneeMap.values());
  });

  constructor(private http: HttpClient) {}

  /**
   * Load all tasks from the API
   */
  loadTasks(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    this.http.get<TasksResponse>(`${this.API_URL}/tasks`)
      .pipe(
        retry(2),
        delay(300), // Simulate network delay
        catchError(this.handleError.bind(this))
      )
      .subscribe({
        next: (response) => {
          this.tasksSignal.set(response.tasks);
          this.loadingSignal.set(false);
        },
        error: (error) => {
          this.errorSignal.set(error);
          this.loadingSignal.set(false);
        }
      });
  }

  /**
   * Create a new task
   */
  createTask(taskData: TaskFormData): Observable<Task> {
    const assignee = this.allAssignees().find(a => a.id === taskData.assigneeId);
    
    const newTask: Task = {
      id: `task-${Date.now()}`,
      ...taskData,
      assignee: assignee!,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isOverdue: new Date(taskData.dueDate) < new Date()
    };
    
    return this.http.post<Task>(`${this.API_URL}/tasks`, newTask)
      .pipe(
        tap(task => {
          this.tasksSignal.update(tasks => [...tasks, task]);
        }),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Update an existing task
   */
  updateTask(id: string, updates: Partial<Task>): Observable<Task> {
    const updatedTask = {
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    return this.http.patch<Task>(`${this.API_URL}/tasks/${id}`, updatedTask)
      .pipe(
        tap(task => {
          this.tasksSignal.update(tasks => 
            tasks.map(t => t.id === id ? { ...t, ...task } : t)
          );
        }),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Update task status (for drag and drop)
   */
  updateTaskStatus(id: string, status: TaskStatus): Observable<Task> {
    return this.updateTask(id, { 
      status,
      completedAt: status === 'done' ? new Date().toISOString() : undefined
    });
  }

  /**
   * Delete a task
   */
  deleteTask(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/tasks/${id}`)
      .pipe(
        tap(() => {
          this.tasksSignal.update(tasks => tasks.filter(t => t.id !== id));
        }),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Update task filters
   */
  updateFilters(filters: Partial<TaskFilters>): void {
    this.filtersSignal.update(current => ({ ...current, ...filters }));
  }

  /**
   * Clear all filters
   */
  clearFilters(): void {
    this.filtersSignal.set({});
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';
    
    if (error.status === 0) {
      errorMessage = 'Network error. Please check your connection.';
    } else if (error.status === 404) {
      errorMessage = 'Resource not found.';
    } else if (error.status >= 500) {
      errorMessage = 'Server error. Please try again later.';
    } else {
      errorMessage = error.error?.message || error.message;
    }
    
    return throwError(() => errorMessage);
  }
}
