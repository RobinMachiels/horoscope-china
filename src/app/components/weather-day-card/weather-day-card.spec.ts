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
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
