/**
 * Statistic-related type definitions and interfaces.
 * Used for the dashboard statistics cards.
 */

/** Direction of a statistic change */
export type ChangeType = 'positive' | 'negative' | 'neutral';

/**
 * Represents a single dashboard statistic card.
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
 * API response shape for statistics endpoint.
 */
export interface StatisticsResponse {
  statistics: Statistic[];
  lastUpdated: string;
}
