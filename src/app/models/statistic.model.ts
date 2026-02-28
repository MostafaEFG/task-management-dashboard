/**
 * Dashboard statistics data models
 */

/**
 * Type of change for a statistic (positive, negative, or neutral trend)
 */
export type ChangeType = 'positive' | 'negative' | 'neutral';

/**
 * Dashboard statistic card data
 */
export interface Statistic {
  id: string;
  title: string;
  icon: string;
  value: number;
  change: string;
  changeLabel: string;
  changeType: ChangeType;
  color: string;
}

/**
 * Response structure for statistics API endpoint
 */
export interface StatisticsResponse {
  statistics: Statistic[];
  lastUpdated: string;
}
