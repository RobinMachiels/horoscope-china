import { HttpClient, HttpParams } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { catchError, finalize, of } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  DailyWeatherSummary,
  GeocodingResponse,
  GeocodingResult,
  getWeatherDescription,
  HourlyForecastItem,
  WeatherLocation,
  WeatherResponse,
} from '../../models/weather';

@Service()
export class WeatherStore {
  private readonly http = inject(HttpClient);

  readonly location = signal<WeatherLocation>(environment.defaultLocation);
  readonly weatherResponse = signal<WeatherResponse>({});
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  readonly searchResults = signal<GeocodingResult[]>([]);
  readonly searching = signal<boolean>(false);
  readonly searchError = signal<string | null>(null);

  readonly showRemainingOnly = signal<boolean>(false);

  readonly hourlyItems = computed<HourlyForecastItem[]>(() => {
    const response = this.weatherResponse();
    const hourly = response.hourly;
    if (!hourly || !hourly.time?.length) {
      return [];
    }

    const currentHour = getCurrentHourInTimezone(response.timezone);

    return hourly.time.map((isoTime, index) => {
      const timeLabel = isoTime.slice(11, 16);
      const hourNumber = Number.parseInt(isoTime.slice(11, 13), 10);
      const weatherCode = hourly.weather_code[index] ?? 0;

      return {
        isoTime,
        timeLabel,
        hourNumber,
        temperature: hourly.temperature_2m[index] ?? 0,
        precipitationProbability: hourly.precipitation_probability[index] ?? 0,
        precipitation: hourly.precipitation[index] ?? 0,
        weatherCode,
        weatherDescription: getWeatherDescription(weatherCode),
        isDay: (hourly.is_day[index] ?? 1) === 1,
        isCurrentHour: hourNumber === currentHour,
        isPastHour: hourNumber < currentHour,
      };
    });
  });

  readonly visibleHourlyItems = computed<HourlyForecastItem[]>(() => {
    const items = this.hourlyItems();
    if (!this.showRemainingOnly()) {
      return items;
    }
    return items.filter((item) => !item.isPastHour);
  });

  readonly dailySummary = computed<DailyWeatherSummary | null>(() => {
    const items = this.hourlyItems();
    if (items.length === 0) {
      return null;
    }

    const temps = items.map((item) => item.temperature);
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);
    const totalPrecipitation = Number(
      items.reduce((sum, item) => sum + item.precipitation, 0).toFixed(1),
    );
    const maxPrecipitationProbability = Math.max(
      ...items.map((item) => item.precipitationProbability),
    );

    const currentItem = items.find((item) => item.isCurrentHour) ?? null;
    const dominantDescription = getDominantDescription(items);
    const dateLabel = formatDutchDate(items[0].isoTime.slice(0, 10));

    return {
      dateLabel,
      minTemp,
      maxTemp,
      totalPrecipitation,
      maxPrecipitationProbability,
      dominantDescription,
      currentTemp: currentItem ? currentItem.temperature : null,
      currentDescription: currentItem ? currentItem.weatherDescription : null,
      isCurrentDay: currentItem ? currentItem.isDay : null,
    };
  });

  loadForecast(targetLocation: WeatherLocation = this.location()): void {
    this.location.set(targetLocation);
    this.loading.set(true);
    this.error.set(null);

    const params = new HttpParams()
      .set('latitude', targetLocation.latitude.toString())
      .set('longitude', targetLocation.longitude.toString())
      .set(
        'hourly',
        'temperature_2m,precipitation_probability,precipitation,weather_code,is_day',
      )
      .set('forecast_days', '1')
      .set('timezone', 'auto');

    this.http
      .get<WeatherResponse>(environment.forecastApiUrl, { params })
      .pipe(
        catchError(() => {
          this.error.set(
            'Kon de weersvoorspelling niet ophalen. Probeer het later opnieuw.',
          );
          return of<WeatherResponse>({});
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe((data) => {
        if (data.hourly) {
          this.weatherResponse.set(data);
        }
      });
  }

  searchCities(query: string): void {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      this.searchResults.set([]);
      this.searchError.set(null);
      return;
    }

    this.searching.set(true);
    this.searchError.set(null);

    const params = new HttpParams()
      .set('name', trimmed)
      .set('count', '5')
      .set('language', 'nl')
      .set('format', 'json');

    this.http
      .get<GeocodingResponse>(environment.geocodingApiUrl, { params })
      .pipe(
        catchError(() => {
          this.searchError.set('Zoeken naar steden is mislukt.');
          return of<GeocodingResponse>({});
        }),
        finalize(() => this.searching.set(false)),
      )
      .subscribe((response) => {
        this.searchResults.set(response.results ?? []);
      });
  }

  selectCity(result: GeocodingResult): void {
    this.searchResults.set([]);
    this.searchError.set(null);
    this.loadForecast({
      name: result.name,
      country: result.country,
      admin1: result.admin1,
      latitude: result.latitude,
      longitude: result.longitude,
    });
  }

  clearSearch(): void {
    this.searchResults.set([]);
    this.searchError.set(null);
  }

  toggleRemainingOnly(): void {
    this.showRemainingOnly.update((value) => !value);
  }
}

function getCurrentHourInTimezone(timezone?: string): number {
  const now = new Date();
  if (!timezone) {
    return now.getHours();
  }
  try {
    const hourStr = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      hour12: false,
      timeZone: timezone,
    }).format(now);
    const parsed = Number.parseInt(hourStr, 10);
    return Number.isNaN(parsed) ? now.getHours() : parsed % 24;
  } catch {
    return now.getHours();
  }
}

function getDominantDescription(items: HourlyForecastItem[]): string {
  const counts = new Map<string, number>();
  for (const item of items) {
    counts.set(
      item.weatherDescription,
      (counts.get(item.weatherDescription) ?? 0) + 1,
    );
  }
  let topDesc = items[0].weatherDescription;
  let topCount = 0;
  for (const [desc, count] of counts.entries()) {
    if (count > topCount) {
      topCount = count;
      topDesc = desc;
    }
  }
  return topDesc;
}

function formatDutchDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) {
    return isoDate;
  }
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('nl-BE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(date);
}
