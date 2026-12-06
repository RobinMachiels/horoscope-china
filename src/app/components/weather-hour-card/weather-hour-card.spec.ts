import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeatherHourCard } from './weather-hour-card';

describe('WeatherHourCard', () => {
  let component: WeatherHourCard;
  let fixture: ComponentFixture<WeatherHourCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherHourCard],
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherHourCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('hour', {
      isoTime: '2026-12-05T14:00',
      timeLabel: '14:00',
      hourNumber: 14,
      temperature: 9.5,
      precipitationProbability: 30,
      precipitation: 0.4,
      weatherCode: 2,
      weatherDescription: 'Half bewolkt',
      isDay: true,
      isCurrentHour: true,
      isPastHour: false,
    });
    await fixture.whenStable();
  });

  it('should create and render hourly values', () => {
    expect(component).toBeTruthy();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('14:00');
    expect(el.textContent).toContain('9.5 °C');
    expect(el.textContent).toContain('Half bewolkt');
    expect(el.textContent).toContain('Dag');
    expect(el.querySelector('.hour-card--current')).not.toBeNull();
  });
});
