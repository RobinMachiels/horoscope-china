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
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
