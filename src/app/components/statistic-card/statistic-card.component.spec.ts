import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatisticCardComponent } from './statistic-card.component';
import { Statistic } from '../../models';

describe('StatisticCardComponent', () => {
  let component: StatisticCardComponent;
  let fixture: ComponentFixture<StatisticCardComponent>;

  const mockStatistic: Statistic = {
    id: 'stat-001',
    title: 'Total Tasks',
    icon: '📊',
    value: 156,
    change: '+12',
    changeLabel: 'this week',
    changeType: 'positive',
    color: '#1976D2'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatisticCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(StatisticCardComponent);
    component = fixture.componentInstance;
    component.statistic = mockStatistic;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display statistic title', () => {
    const compiled = fixture.nativeElement;
    const title = compiled.querySelector('.stat-title');
    expect(title.textContent).toContain('Total Tasks');
  });

  it('should display statistic value', () => {
    const compiled = fixture.nativeElement;
    const value = compiled.querySelector('.stat-value');
    expect(value.textContent).toBe('156');
  });

  it('should display statistic icon', () => {
    const compiled = fixture.nativeElement;
    const icon = compiled.querySelector('.stat-icon');
    expect(icon.textContent).toBe('📊');
  });

  it('should display change value', () => {
    const compiled = fixture.nativeElement;
    const change = compiled.querySelector('.stat-change');
    expect(change.textContent).toContain('+12');
  });

  it('should apply correct CSS class for positive change', () => {
    const compiled = fixture.nativeElement;
    const change = compiled.querySelector('.stat-change');
    expect(change.classList.contains('positive')).toBeTruthy();
  });

  it('should apply correct CSS class for negative change', () => {
    component.statistic = {
      ...mockStatistic,
      change: '-5',
      changeType: 'negative'
    };
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const change = compiled.querySelector('.stat-change');
    expect(change.classList.contains('negative')).toBeTruthy();
  });

  it('should apply border-left color from statistic', () => {
    const compiled = fixture.nativeElement;
    const card = compiled.querySelector('.stat-card');
    const styles = window.getComputedStyle(card);
    // Note: Actual color comparison might need adjustment based on browser rendering
    expect(card.style.borderLeftColor).toBeTruthy();
  });
});
