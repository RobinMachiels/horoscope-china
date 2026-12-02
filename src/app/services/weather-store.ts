import { Service, signal } from '@angular/core';
import { WeatherResponse } from '../../models/weather';

@Service()
export class WeatherStore {

    

    weatherResponse = signal<WeatherResponse>({});

}
