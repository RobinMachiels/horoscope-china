import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeatherDayCard } from './weather-day-card';

describe('WeatherDayCard', () => {
  let component: WeatherDayCard;
  let fixture: ComponentFixture<WeatherDayCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherDayCard],
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherDayCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('location', {
      name: 'Brussel',
      country: 'België',
      latitude: 50.8503,
      longitude: 4.3517,
    });
    fixture.componentRef.setInput('summary', {
      dateLabel: 'zaterdag 5 december',
      minTemp: 3.1,
      maxTemp: 10.4,
      totalPrecipitation: 1.5,
      maxPrecipitationProbability: 65,
      dominantDescription: 'Half bewolkt',
      currentTemp: 8.2,
      currentDescription: 'Half bewolkt',
      isCurrentDay: true,
    });
    await fixture.whenStable();
  });

  it('should create and render location and summary metrics', () => {
    expect(component).toBeTruthy();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Brussel');
    expect(text).toContain('3.1 °C / 10.4 °C');
    expect(text).toContain('1.5 mm');
  });
});
