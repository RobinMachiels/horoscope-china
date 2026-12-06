import { Component, input } from '@angular/core';
import { DailyWeatherSummary, WeatherLocation } from '../../../models/weather';

@Component({
  imports: [],
  selector: 'app-weather-day-card',
  styleUrl: './weather-day-card.css',
  templateUrl: './weather-day-card.html',
})
export class WeatherDayCard {
  readonly location = input.required<WeatherLocation>();
  readonly summary = input.required<DailyWeatherSummary>();
}
