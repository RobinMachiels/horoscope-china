import { Component, inject, OnInit, signal } from '@angular/core';
import { GeocodingResult } from '../../../models/weather';
import { WeatherDayCard } from '../../components/weather-day-card/weather-day-card';
import { WeatherHourCard } from '../../components/weather-hour-card/weather-hour-card';
import { WeatherStore } from '../../services/weather-store';

@Component({
  imports: [WeatherDayCard, WeatherHourCard],
  selector: 'app-weather-page',
  styleUrl: './weather-page.css',
  templateUrl: './weather-page.html',
})
export class WeatherPage implements OnInit {
  protected readonly store = inject(WeatherStore);
  protected readonly searchQuery = signal<string>('');

  ngOnInit(): void {
    if (this.store.hourlyItems().length === 0) {
      this.store.loadForecast();
    }
  }

  protected onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
    if (!target.value.trim()) {
      this.store.clearSearch();
    }
  }

  protected onSearchSubmit(event: Event): void {
    event.preventDefault();
    this.store.searchCities(this.searchQuery());
  }

  protected onSelectCity(result: GeocodingResult): void {
    this.searchQuery.set(result.name);
    this.store.selectCity(result);
  }

  protected onToggleRemaining(): void {
    this.store.toggleRemainingOnly();
  }

  protected onRetry(): void {
    this.store.loadForecast();
  }
}
