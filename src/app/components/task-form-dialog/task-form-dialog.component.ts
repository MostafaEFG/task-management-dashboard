import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { Task, TaskFormData } from '../../models';
import { TaskService } from '../../services';

interface DialogData {
  mode: 'create' | 'edit';
  task?: Task;
}

/**
 * Dialog component for creating and editing tasks
 * Uses reactive forms with validation
 */
@Component({
  selector: 'app-task-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    MatIconModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.mode === 'create' ? 'Create New Task' : 'Edit Task' }}</h2>
    
    <mat-dialog-content>
      <form [formGroup]="taskForm" class="task-form">
        <mat-form-field appearance="outline">
          <mat-label>Title</mat-label>
          <input matInput formControlName="title" placeholder="Enter task title">
          @if (taskForm.get('title')?.hasError('required') && taskForm.get('title')?.touched) {
            <mat-error>Title is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Description</mat-label>
          <textarea 
            matInput 
            formControlName="description" 
            rows="3"
            placeholder="Enter task description">
          </textarea>
          @if (taskForm.get('description')?.hasError('required') && taskForm.get('description')?.touched) {
            <mat-error>Description is required</mat-error>
          }
        </mat-form-field>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Status</mat-label>
            <mat-select formControlName="status">
              <mat-option value="todo">To Do</mat-option>
              <mat-option value="in_progress">In Progress</mat-option>
              <mat-option value="done">Done</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Priority</mat-label>
            <mat-select formControlName="priority">
              <mat-option value="low">Low</mat-option>
              <mat-option value="medium">Medium</mat-option>
              <mat-option value="high">High</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Due Date</mat-label>
            <input 
              matInput 
              [matDatepicker]="picker" 
              formControlName="dueDate"
              placeholder="Select due date">
            <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
            @if (taskForm.get('dueDate')?.hasError('required') && taskForm.get('dueDate')?.touched) {
              <mat-error>Due date is required</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Assignee</mat-label>
            <mat-select formControlName="assigneeId">
              @for (assignee of taskService.allAssignees(); track assignee.id) {
                <mat-option [value]="assignee.id">
                  {{ assignee.name }}
                </mat-option>
              }
            </mat-select>
            @if (taskForm.get('assigneeId')?.hasError('required') && taskForm.get('assigneeId')?.touched) {
              <mat-error>Assignee is required</mat-error>
            }
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline">
          <mat-label>Tags (comma separated)</mat-label>
          <input 
            matInput 
            formControlName="tagsInput"
            placeholder="e.g. Frontend, Backend, Design">
        </mat-form-field>

        @if (tags.length > 0) {
          <div class="tags-preview">
            @for (tag of tags; track tag) {
              <mat-chip (removed)="removeTag(tag)">
                {{ tag }}
                <mat-icon matChipRemove>cancel</mat-icon>
              </mat-chip>
            }
          </div>
        }
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button 
        mat-raised-button 
        color="primary"
        (click)="onSubmit()"
        [disabled]="taskForm.invalid">
        {{ data.mode === 'create' ? 'Create' : 'Update' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .task-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 500px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    mat-form-field {
      width: 100%;
    }

    .tags-preview {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    mat-dialog-content {
      padding: 20px 24px;
      max-height: 70vh;
      overflow-y: auto;
    }

    mat-dialog-actions {
      padding: 16px 24px;
    }

    @media (max-width: 768px) {
      .task-form {
        min-width: auto;
      }

      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class TaskFormDialogComponent implements OnInit {
  taskForm: FormGroup;
  tags: string[] = [];

  constructor(
    private fb: FormBuilder,
    public taskService: TaskService,
    private dialogRef: MatDialogRef<TaskFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      status: ['todo', Validators.required],
      priority: ['medium', Validators.required],
      dueDate: ['', Validators.required],
      assigneeId: ['', Validators.required],
      tagsInput: ['']
    });
  }

  ngOnInit(): void {
    if (this.data.mode === 'edit' && this.data.task) {
      const task = this.data.task;
      this.tags = [...task.tags];
      
      this.taskForm.patchValue({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        dueDate: new Date(task.dueDate),
        assigneeId: task.assignee.id,
        tagsInput: ''
      });
    }

    // Watch for tags input changes
    this.taskForm.get('tagsInput')?.valueChanges.subscribe(value => {
      if (value && value.includes(',')) {
        const newTags = value.split(',').map((t: string) => t.trim()).filter((t: string) => t);
        this.tags = [...new Set([...this.tags, ...newTags])];
        this.taskForm.patchValue({ tagsInput: '' }, { emitEvent: false });
      }
    });
  }

  removeTag(tag: string): void {
    this.tags = this.tags.filter(t => t !== tag);
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      const dueDate = new Date(formValue.dueDate);
      
      const taskData: TaskFormData = {
        title: formValue.title,
        description: formValue.description,
        status: formValue.status,
        priority: formValue.priority,
        dueDate: dueDate.toISOString().split('T')[0],
        assigneeId: formValue.assigneeId,
        tags: this.tags
      };

      this.dialogRef.close(taskData);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
