import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Weather } from './weather';

describe('Weather', () => {
  let component: Weather;
  let fixture: ComponentFixture<Weather>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Weather],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Weather);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne((r) =>
      r.url === 'https://api.open-meteo.com/v1/forecast',
    );
    req.flush({
      timezone: 'Europe/Brussels',
      hourly: {
        time: ['2026-12-05T14:00'],
        temperature_2m: [8.5],
        precipitation_probability: [25],
        precipitation: [0],
        weather_code: [1],
        is_day: [1],
      },
    });
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create and render hourly card', () => {
    expect(component).toBeTruthy();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-weather-hour-card').length).toBe(1);
    expect(el.querySelector('app-weather-day-card')).not.toBeNull();
  });
});
