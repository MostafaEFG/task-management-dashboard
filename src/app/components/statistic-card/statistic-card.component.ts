import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Statistic } from '../../models';

/**
 * Presentational component for a statistic card
 * Uses OnPush change detection for performance
 */
@Component({
  selector: 'app-statistic-card',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stat-card" [style.border-left-color]="statistic.color">
      <div class="stat-header">
        <span class="stat-icon">{{ statistic.icon }}</span>
        <span class="stat-title">{{ statistic.title }}</span>
      </div>
      <div class="stat-value">{{ statistic.value }}</div>
      <div class="stat-footer">
        <span 
          class="stat-change"
          [ngClass]="{
            'positive': statistic.changeType === 'positive',
            'negative': statistic.changeType === 'negative',
            'neutral': statistic.changeType === 'neutral'
          }">
          {{ statistic.change }}
        </span>
        <span class="stat-label">{{ statistic.changeLabel }}</span>
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      border-left: 4px solid;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
      transition: transform 0.2s, box-shadow 0.2s;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }
    }

    .stat-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }

    .stat-icon {
      font-size: 20px;
    }

    .stat-title {
      font-size: 14px;
      color: #6b7280;
      font-weight: 500;
    }

    .stat-value {
      font-size: 32px;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 8px;
    }

    .stat-footer {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
    }

    .stat-change {
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 12px;

      &.positive {
        color: #059669;
        background: #d1fae5;
      }

      &.negative {
        color: #dc2626;
        background: #fee2e2;
      }

      &.neutral {
        color: #6b7280;
        background: #f3f4f6;
      }
    }

    .stat-label {
      color: #9ca3af;
    }
  `]
})
export class StatisticCardComponent {
  @Input({ required: true }) statistic!: Statistic;
}
