
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { fetchWeatherWithAI } from './services/geminiService';
import { WeatherData, UserLocation, UserSettings } from './types';
import WeatherDashboard from './components/WeatherDashboard';
import SettingsModal from './components/SettingsModal';

const DEFAULT_SETTINGS: UserSettings = {
  tempUnit: 'C',
  windUnit: 'km/h',
  defaultLocation: 'San Francisco'
};

const App: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  
  // Load settings from localStorage or use defaults
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('skyai_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  // Reference to prevent duplicate calls during mount/strict mode
  const initialLoadDone = useRef(false);

  const loadWeather = useCallback(async (location: UserLocation | string, currentSettings: UserSettings) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherWithAI(location, currentSettings);
      setWeatherData(data);
    } catch (err) {
      setError("Failed to fetch intelligent weather data. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      loadWeather(searchQuery, settings);
    }
  };

  const getUserLocation = useCallback(() => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          loadWeather({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }, settings);
        },
        () => {
          // If geolocation fails, try default location from settings
          if (settings.defaultLocation) {
            loadWeather(settings.defaultLocation, settings);
          } else {
            setError("Location access denied. Please search manually.");
            setLoading(false);
          }
        }
      );
    } else {
      // Fallback to default location
      if (settings.defaultLocation) {
        loadWeather(settings.defaultLocation, settings);
      } else {
        setError("Geolocation is not supported by your browser.");
      }
    }
  }, [loadWeather, settings]);

  const saveSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    localStorage.setItem('skyai_settings', JSON.stringify(newSettings));
    
    // Refresh weather data with new units if we already have data
    if (weatherData) {
      loadWeather(weatherData.location, newSettings);
    }
  };

  useEffect(() => {
    if (!initialLoadDone.current) {
      initialLoadDone.current = true;
      getUserLocation();
    }
  }, [getUserLocation]);

  return (
    <div className="min-h-screen pb-12 px-4 md:px-8">
      {/* Navbar / Search */}
      <nav className="max-w-6xl mx-auto py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">SkyAI</h1>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <form onSubmit={handleSearch} className="relative w-full md:w-80 group">
            <input
              type="text"
              placeholder="Search city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl py-3 px-5 pl-12 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all backdrop-blur-sm"
            />
            <svg className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </form>
          
          <div className="flex gap-2">
            <button 
              onClick={getUserLocation}
              className="p-3 bg-slate-800/50 border border-slate-700 rounded-2xl text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all backdrop-blur-sm"
              title="Use current location"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>

            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-3 bg-slate-800/50 border border-slate-700 rounded-2xl text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all backdrop-blur-sm"
              title="Settings"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto">
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 space-y-6">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 bg-indigo-500/10 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-xl font-medium text-slate-200">Analyzing Atmosphere...</h3>
              <p className="text-slate-500 text-sm">Gemini is fetching hyper-local insights via Google Search.</p>
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-8 text-center max-w-md mx-auto mt-20">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-200 mb-2">Weather Blocked</h3>
            <p className="text-slate-400 mb-6">{error}</p>
            <button 
              onClick={() => setError(null)}
              className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-xl transition-colors"
            >
              Dismiss
            </button>
          </div>
        )}

        {!loading && !error && weatherData && (
          <WeatherDashboard data={weatherData} settings={settings} />
        )}

        {!loading && !error && !weatherData && (
          <div className="text-center py-40">
            <h2 className="text-4xl font-light text-slate-500 mb-4">Search a city to get started</h2>
            <p className="text-slate-600">Get intelligent weather forecasts powered by Gemini AI.</p>
          </div>
        )}
      </main>

      {isSettingsOpen && (
        <SettingsModal 
          settings={settings} 
          onSave={saveSettings} 
          onClose={() => setIsSettingsOpen(false)} 
        />
      )}

      <footer className="max-w-6xl mx-auto mt-20 pt-8 border-t border-slate-800 text-center text-slate-600 text-sm">
        <p>© {new Date().getFullYear()} SkyAI - Powered by Google Gemini & Search Grounding</p>
      </footer>
    </div>
  );
};

export default App;
