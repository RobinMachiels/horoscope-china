export interface WeatherHourlyUnits {
  time: string;
  temperature_2m: string;
  precipitation_probability: string;
  precipitation: string;
  weather_code: string;
  is_day: string;
}

export interface WeatherHourlyData {
  time: string[];
  temperature_2m: number[];
  precipitation_probability: number[];
  precipitation: number[];
  weather_code: number[];
  is_day: number[];
}

export interface WeatherResponse {
  latitude?: number;
  longitude?: number;
  timezone?: string;
  timezone_abbreviation?: string;
  utc_offset_seconds?: number;
  hourly_units?: WeatherHourlyUnits;
  hourly?: WeatherHourlyData;
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  timezone?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface WeatherLocation {
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface HourlyForecastItem {
  isoTime: string;
  timeLabel: string;
  hourNumber: number;
  temperature: number;
  precipitationProbability: number;
  precipitation: number;
  weatherCode: number;
  weatherDescription: string;
  isDay: boolean;
  isCurrentHour: boolean;
  isPastHour: boolean;
}

export interface DailyWeatherSummary {
  dateLabel: string;
  minTemp: number;
  maxTemp: number;
  totalPrecipitation: number;
  maxPrecipitationProbability: number;
  dominantDescription: string;
  currentTemp: number | null;
  currentDescription: string | null;
  isCurrentDay: boolean | null;
}

const WMO_DESCRIPTIONS_NL: Record<number, string> = {
  0: 'Helder',
  1: 'Overwegend helder',
  2: 'Half bewolkt',
  3: 'Bewolkt',
  45: 'Mist',
  48: 'Rijpmist',
  51: 'Lichte motregen',
  53: 'Matige motregen',
  55: 'Dichte motregen',
  56: 'Lichte aanvriezende motregen',
  57: 'Dichte aanvriezende motregen',
  61: 'Lichte regen',
  63: 'Matige regen',
  65: 'Zware regen',
  66: 'Lichte ijsregen',
  67: 'Zware ijsregen',
  71: 'Lichte sneeuwval',
  73: 'Matige sneeuwval',
  75: 'Zware sneeuwval',
  77: 'Sneeuwkorrels',
  80: 'Lichte regenbuien',
  81: 'Matige regenbuien',
  82: 'Zware regenbuien',
  85: 'Lichte sneeuwbuien',
  86: 'Zware sneeuwbuien',
  95: 'Onweer',
  96: 'Onweer met lichte hagel',
  99: 'Onweer met zware hagel',
};

export function getWeatherDescription(code: number): string {
  return WMO_DESCRIPTIONS_NL[code] ?? `Weercode ${code}`;
}
