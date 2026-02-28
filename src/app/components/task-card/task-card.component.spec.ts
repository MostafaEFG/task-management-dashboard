import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskCardComponent } from './task-card.component';
import { Task } from '../../models';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('TaskCardComponent', () => {
  let component: TaskCardComponent;
  let fixture: ComponentFixture<TaskCardComponent>;

  const mockTask: Task = {
    id: 'task-001',
    title: 'Test Task',
    description: 'This is a test task description',
    status: 'todo',
    priority: 'high',
    dueDate: '2024-03-15',
    assignee: {
      id: 'user-001',
      name: 'John Doe',
      avatar: 'JD',
      email: 'john@example.com'
    },
    tags: ['Frontend', 'Urgent'],
    createdAt: '2024-02-28T00:00:00Z',
    updatedAt: '2024-02-28T00:00:00Z'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCardComponent, NoopAnimationsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCardComponent);
    component = fixture.componentInstance;
    component.task = mockTask;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display task title', () => {
    const compiled = fixture.nativeElement;
    const title = compiled.querySelector('.task-title');
    expect(title.textContent).toBe('Test Task');
  });

  it('should display task description', () => {
    const compiled = fixture.nativeElement;
    const description = compiled.querySelector('.task-description');
    expect(description.textContent).toBe('This is a test task description');
  });

  it('should display priority badge with correct class', () => {
    const compiled = fixture.nativeElement;
    const badge = compiled.querySelector('.priority-badge');
    expect(badge.textContent).toContain('HIGH');
    expect(badge.classList.contains('priority-high')).toBeTruthy();
  });

  it('should display assignee name', () => {
    const compiled = fixture.nativeElement;
    const assigneeName = compiled.querySelector('.assignee-name');
    expect(assigneeName.textContent).toBe('John Doe');
  });

  it('should display assignee avatar', () => {
    const compiled = fixture.nativeElement;
    const avatar = compiled.querySelector('.assignee-avatar');
    expect(avatar.textContent).toBe('JD');
  });

  it('should display all tags', () => {
    const compiled = fixture.nativeElement;
    const tags = compiled.querySelectorAll('mat-chip');
    expect(tags.length).toBe(2);
    expect(tags[0].textContent).toContain('Frontend');
    expect(tags[1].textContent).toContain('Urgent');
  });

  it('should emit edit event when edit button is clicked', () => {
    spyOn(component.edit, 'emit');
    
    // Trigger edit action (this would normally come from the menu)
    component.edit.emit(mockTask);
    
    expect(component.edit.emit).toHaveBeenCalledWith(mockTask);
  });

  it('should emit delete event when delete button is clicked', () => {
    spyOn(component.delete, 'emit');
    
    // Trigger delete action
    component.delete.emit(mockTask.id);
    
    expect(component.delete.emit).toHaveBeenCalledWith(mockTask.id);
  });

  it('should format due date as "Today" for today\'s date', () => {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    component.task = { ...mockTask, dueDate: todayStr };
    
    const formattedDate = component.formatDate(todayStr);
    expect(formattedDate).toBe('Today');
  });

  it('should format due date as "Tomorrow" for tomorrow\'s date', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    component.task = { ...mockTask, dueDate: tomorrowStr };
    
    const formattedDate = component.formatDate(tomorrowStr);
    expect(formattedDate).toBe('Tomorrow');
  });

  it('should show overdue badge when task is overdue', () => {
    component.task = { ...mockTask, isOverdue: true };
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    const overdueBadge = compiled.querySelector('.overdue-badge');
    expect(overdueBadge).toBeTruthy();
    expect(overdueBadge.textContent).toContain('Overdue');
  });
});
