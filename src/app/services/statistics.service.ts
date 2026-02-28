import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, delay, tap } from 'rxjs/operators';
import { Statistic, StatisticsResponse } from '../models';

/**
 * Service for managing dashboard statistics
 * Uses signals for reactive state management
 */
@Injectable({
  providedIn: 'root'
})
export class StatisticsService {
  private readonly API_URL = 'http://localhost:3000';
  
  // Signals for reactive state management
  private statisticsSignal = signal<Statistic[]>([]);
  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);
  
  // Public readonly signals
  readonly statistics = this.statisticsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  constructor(private http: HttpClient) {}

  /**
   * Load statistics from the API
   */
  loadStatistics(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    this.http.get<StatisticsResponse>(`${this.API_URL}/statistics`)
      .pipe(
        retry(2),
        delay(300), // Simulate network delay
        catchError(this.handleError.bind(this))
      )
      .subscribe({
        next: (response) => {
          this.statisticsSignal.set(response.statistics);
          this.loadingSignal.set(false);
        },
        error: (error) => {
          this.errorSignal.set(error);
          this.loadingSignal.set(false);
        }
      });
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';
    
    if (error.status === 0) {
      errorMessage = 'Network error. Please check your connection.';
    } else if (error.status === 404) {
      errorMessage = 'Resource not found.';
    } else if (error.status >= 500) {
      errorMessage = 'Server error. Please try again later.';
    } else {
      errorMessage = error.error?.message || error.message;
    }
    
    return throwError(() => errorMessage);
  }
}
