import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, StatisticsService } from '../../services';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';
import { StatisticCardComponent } from '../../components/statistic-card/statistic-card.component';
import { TaskBoardComponent } from '../../components/task-board/task-board.component';
import { TaskFormDialogComponent } from '../../components/task-form-dialog/task-form-dialog.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

/**
 * Smart component for the main dashboard page
 * Manages state and data flow to presentational components
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    HeaderComponent,
    StatisticCardComponent,
    TaskBoardComponent,
    TaskFormDialogComponent,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  constructor(
    public taskService: TaskService,
    public statisticsService: StatisticsService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  /**
   * Load all required data
   */
  loadData(): void {
    this.taskService.loadTasks();
    this.statisticsService.loadStatistics();
  }

  /**
   * Handle search input from header
   */
  onSearch(query: string): void {
    this.taskService.updateFilters({ searchQuery: query });
  }

  /**
   * Open dialog to create new task
   */
  openCreateTaskDialog(): void {
    const dialogRef = this.dialog.open(TaskFormDialogComponent, {
      width: '600px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.taskService.createTask(result).subscribe();
      }
    });
  }

  /**
   * Reload data
   */
  refresh(): void {
    this.loadData();
  }
}
