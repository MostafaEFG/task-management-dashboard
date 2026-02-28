import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

/**
 * Presentational component for the sidebar navigation
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatButtonModule],
  template: `
    <aside class="sidebar">
      <div class="logo-section">
        <div class="logo-icon">
          <mat-icon>task_alt</mat-icon>
        </div>
        <span class="logo-text">Task Manager</span>
      </div>

      <nav class="nav-menu">
        <a class="nav-item active" routerLinkActive="active">
          <mat-icon>dashboard</mat-icon>
          <span>Dashboard</span>
        </a>
        <a class="nav-item">
          <mat-icon>assignment</mat-icon>
          <span>Tasks</span>
        </a>
        <a class="nav-item">
          <mat-icon>calendar_today</mat-icon>
          <span>Calendar</span>
        </a>
        <a class="nav-item">
          <mat-icon>bar_chart</mat-icon>
          <span>Analytics</span>
        </a>
        <a class="nav-item">
          <mat-icon>group</mat-icon>
          <span>Team</span>
        </a>
        <a class="nav-item">
          <mat-icon>settings</mat-icon>
          <span>Settings</span>
        </a>
      </nav>

      <button mat-stroked-button class="new-task-btn-sidebar">
        <mat-icon>add</mat-icon>
        New Task
      </button>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      background: #1e293b;
      color: white;
      display: flex;
      flex-direction: column;
      padding: 24px 16px;
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
    }

    .logo-section {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 32px;
      padding: 0 8px;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background: #3b82f6;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;

      mat-icon {
        font-size: 24px;
        width: 24px;
        height: 24px;
      }
    }

    .logo-text {
      font-size: 18px;
      font-weight: 600;
    }

    .nav-menu {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 8px;
      color: #94a3b8;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 14px;

      &:hover {
        background: #334155;
        color: white;
      }

      &.active {
        background: #3b82f6;
        color: white;
      }

      mat-icon {
        font-size: 20px;
        width: 20px;
        height: 20px;
      }
    }

    .new-task-btn-sidebar {
      width: 100%;
      margin-top: 16px;
      border-color: #475569;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;

      &:hover {
        background: #334155;
      }
    }

    @media (max-width: 768px) {
      .sidebar {
        width: 70px;
        padding: 16px 8px;
      }

      .logo-text,
      .nav-item span,
      .new-task-btn-sidebar span {
        display: none;
      }

      .nav-item {
        justify-content: center;
      }
    }
  `]
})
export class SidebarComponent {}
