import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TaskService } from './task.service';
import { Task, TaskFormData } from '../models';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TaskService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load tasks from API', () => {
    const mockResponse = {
      tasks: [
        {
          id: 'task-001',
          title: 'Test Task',
          description: 'Test Description',
          status: 'todo' as const,
          priority: 'high' as const,
          dueDate: '2024-03-01',
          assignee: {
            id: 'user-001',
            name: 'John Doe',
            avatar: 'JD',
            email: 'john@example.com'
          },
          tags: ['test'],
          createdAt: '2024-02-28T00:00:00Z',
          updatedAt: '2024-02-28T00:00:00Z'
        }
      ],
      meta: {
        totalCount: 1,
        lastUpdated: '2024-02-28T00:00:00Z'
      }
    };

    service.loadTasks();

    const req = httpMock.expectOne('http://localhost:3000/tasks');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(service.tasks().length).toBe(1);
    expect(service.tasks()[0].title).toBe('Test Task');
  });

  it('should filter tasks by status', () => {
    // Set up initial tasks
    const mockResponse = {
      tasks: [
        { id: '1', status: 'todo', title: 'Task 1' } as Task,
        { id: '2', status: 'in_progress', title: 'Task 2' } as Task,
        { id: '3', status: 'done', title: 'Task 3' } as Task
      ],
      meta: { totalCount: 3, lastUpdated: new Date().toISOString() }
    };

    service.loadTasks();
    const req = httpMock.expectOne('http://localhost:3000/tasks');
    req.flush(mockResponse);

    // Apply filter
    service.updateFilters({ status: 'todo' });

    // Check filtered results
    expect(service.filteredTasks().length).toBe(1);
    expect(service.filteredTasks()[0].status).toBe('todo');
  });

  it('should search tasks by title', () => {
    const mockResponse = {
      tasks: [
        {
          id: '1',
          title: 'Design homepage',
          description: 'Create new layout'
        } as Task,
        {
          id: '2',
          title: 'Fix bug',
          description: 'Bug in production'
        } as Task
      ],
      meta: { totalCount: 2, lastUpdated: new Date().toISOString() }
    };

    service.loadTasks();
    const req = httpMock.expectOne('http://localhost:3000/tasks');
    req.flush(mockResponse);

    service.updateFilters({ searchQuery: 'design' });

    expect(service.filteredTasks().length).toBe(1);
    expect(service.filteredTasks()[0].title).toContain('Design');
  });

  it('should compute tasks by status', () => {
    const mockResponse = {
      tasks: [
        { id: '1', status: 'todo' } as Task,
        { id: '2', status: 'todo' } as Task,
        { id: '3', status: 'in_progress' } as Task,
        { id: '4', status: 'done' } as Task
      ],
      meta: { totalCount: 4, lastUpdated: new Date().toISOString() }
    };

    service.loadTasks();
    const req = httpMock.expectOne('http://localhost:3000/tasks');
    req.flush(mockResponse);

    const statusCounts = service.tasksByStatus();
    expect(statusCounts.todo).toBe(2);
    expect(statusCounts.in_progress).toBe(1);
    expect(statusCounts.done).toBe(1);
  });
});
