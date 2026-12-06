import { Component, input } from '@angular/core';
import { HourlyForecastItem } from '../../../models/weather';

@Component({
  imports: [],
  selector: 'app-weather-hour-card',
  styleUrl: './weather-hour-card.css',
  templateUrl: './weather-hour-card.html',
})
export class WeatherHourCard {
  readonly hour = input.required<HourlyForecastItem>();
}
