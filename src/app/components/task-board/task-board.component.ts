import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TaskService } from '../../services';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskFormDialogComponent } from '../task-form-dialog/task-form-dialog.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { Task } from '../../models';

/**
 * Presentational component for the task board with columns
 */
@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, TaskCardComponent, MatDialogModule],
  template: `
    <div class="task-board">
      <div class="task-column">
        <div class="column-header">
          <h3 class="column-title">TO DO</h3>
          <span class="task-count">{{ taskService.todoTasks().length }}</span>
        </div>
        <div class="tasks-list">
          @for (task of taskService.todoTasks(); track task.id) {
            <app-task-card 
              [task]="task"
              (edit)="onEditTask($event)"
              (delete)="onDeleteTask($event)"
            />
          } @empty {
            <div class="empty-state">No tasks</div>
          }
        </div>
      </div>

      <div class="task-column">
        <div class="column-header">
          <h3 class="column-title">IN PROGRESS</h3>
          <span class="task-count">{{ taskService.inProgressTasks().length }}</span>
        </div>
        <div class="tasks-list">
          @for (task of taskService.inProgressTasks(); track task.id) {
            <app-task-card 
              [task]="task"
              (edit)="onEditTask($event)"
              (delete)="onDeleteTask($event)"
            />
          } @empty {
            <div class="empty-state">No tasks</div>
          }
        </div>
      </div>

      <div class="task-column">
        <div class="column-header">
          <h3 class="column-title">DONE</h3>
          <span class="task-count">{{ taskService.doneTasks().length }}</span>
        </div>
        <div class="tasks-list">
          @for (task of taskService.doneTasks(); track task.id) {
            <app-task-card 
              [task]="task"
              (edit)="onEditTask($event)"
              (delete)="onDeleteTask($event)"
            />
          } @empty {
            <div class="empty-state">No tasks</div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task-board {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .task-column {
      display: flex;
      flex-direction: column;
      min-height: 400px;
    }

    .column-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 2px solid #e5e7eb;
    }

    .column-title {
      font-size: 14px;
      font-weight: 700;
      color: #4b5563;
      margin: 0;
      letter-spacing: 0.5px;
    }

    .task-count {
      background: #f3f4f6;
      color: #6b7280;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 12px;
    }

    .tasks-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      flex: 1;
    }

    .empty-state {
      text-align: center;
      color: #9ca3af;
      font-size: 14px;
      padding: 40px 20px;
    }

    @media (max-width: 1024px) {
      .task-board {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .task-board {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class TaskBoardComponent {
  constructor(
    public taskService: TaskService,
    private dialog: MatDialog
  ) {}

  onEditTask(task: Task): void {
    const dialogRef = this.dialog.open(TaskFormDialogComponent, {
      width: '600px',
      data: { mode: 'edit', task }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.taskService.updateTask(task.id, result).subscribe();
      }
    });
  }

  onDeleteTask(taskId: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Task',
        message: 'Are you sure you want to delete this task? This action cannot be undone.'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.taskService.deleteTask(taskId).subscribe();
      }
    });
  }
}
