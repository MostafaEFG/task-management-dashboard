import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';

/**
 * Presentational component for the header with search and user info
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, MatButtonModule, MatBadgeModule],
  template: `
    <header class="header">
      <div class="search-section">
        <mat-icon class="search-icon">search</mat-icon>
        <input 
          type="text" 
          class="search-input" 
          placeholder="Search tasks..."
          [(ngModel)]="searchQuery"
          (ngModelChange)="onSearchChange()"
        />
      </div>

      <div class="header-actions">
        <button mat-icon-button matBadge="3" matBadgeColor="warn">
          <mat-icon>notifications</mat-icon>
        </button>
        <div class="user-avatar">
          <span>JD</span>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 24px;
      background: white;
      border-bottom: 1px solid #e5e7eb;
      gap: 16px;
    }

    .search-section {
      flex: 1;
      max-width: 500px;
      position: relative;
      display: flex;
      align-items: center;
      background: #f9fafb;
      border-radius: 10px;
      padding: 10px 16px;
    }

    .search-icon {
      color: #9ca3af;
      margin-right: 8px;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .search-input {
      flex: 1;
      border: none;
      background: transparent;
      outline: none;
      font-size: 14px;
      color: #1f2937;

      &::placeholder {
        color: #9ca3af;
      }
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #3b82f6;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
    }

    @media (max-width: 768px) {
      .header {
        padding: 12px 16px;
      }

      .search-section {
        max-width: none;
      }
    }
  `]
})
export class HeaderComponent {
  @Output() searchChange = new EventEmitter<string>();
  
  searchQuery = '';

  onSearchChange(): void {
    this.searchChange.emit(this.searchQuery);
  }
}
