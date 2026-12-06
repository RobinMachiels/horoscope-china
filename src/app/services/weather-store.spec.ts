import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { WeatherStore } from './weather-store';

describe('WeatherStore', () => {
  let service: WeatherStore;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(WeatherStore);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created with default location Brussel', () => {
    expect(service).toBeTruthy();
    expect(service.location().name).toBe('Brussel');
  });

  it('should load 1-day hourly forecast and compute summary', () => {
    service.loadForecast();

    const req = httpMock.expectOne((r) =>
      r.url === 'https://api.open-meteo.com/v1/forecast' &&
      r.params.get('forecast_days') === '1' &&
      r.params.get('hourly') ===
        'temperature_2m,precipitation_probability,precipitation,weather_code,is_day',
    );

    req.flush({
      timezone: 'Europe/Brussels',
      hourly: {
        time: ['2026-12-05T00:00', '2026-12-05T12:00', '2026-12-05T23:00'],
        temperature_2m: [4.2, 9.8, 5.1],
        precipitation_probability: [10, 60, 20],
        precipitation: [0, 1.4, 0.2],
        weather_code: [3, 61, 2],
        is_day: [0, 1, 0],
      },
    });

    expect(service.hourlyItems().length).toBe(3);
    expect(service.hourlyItems()[1].weatherDescription).toBe('Lichte regen');
    expect(service.hourlyItems()[1].isDay).toBe(true);
    expect(service.dailySummary()?.minTemp).toBe(4.2);
    expect(service.dailySummary()?.maxTemp).toBe(9.8);
    expect(service.dailySummary()?.totalPrecipitation).toBe(1.6);
  });

  it('should search cities via geocoding API', () => {
    service.searchCities('Antwerpen');

    const req = httpMock.expectOne((r) =>
      r.url === 'https://geocoding-api.open-meteo.com/v1/search' &&
      r.params.get('name') === 'Antwerpen',
    );

    req.flush({
      results: [
        {
          id: 2803138,
          name: 'Antwerpen',
          latitude: 51.22047,
          longitude: 4.40026,
          country: 'België',
        },
      ],
    });

    expect(service.searchResults().length).toBe(1);
    expect(service.searchResults()[0].name).toBe('Antwerpen');
  });
});
