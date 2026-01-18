
export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  high: number;
  low: number;
  humidity: number;
  windSpeed: string;
  visibility: string;
  uvIndex: string;
  forecast: Array<{
    day: string;
    temp: number;
    condition: string;
  }>;
  aiInsights: {
    summary: string;
    clothingAdvice: string;
    activitySuggestions: string[];
  };
  sources: Array<{
    title: string;
    uri: string;
  }>;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  city?: string;
}

export interface UserSettings {
  tempUnit: 'C' | 'F';
  windUnit: 'km/h' | 'mph';
  defaultLocation: string;
}
