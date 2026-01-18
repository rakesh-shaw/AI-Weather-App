
import React, { useState } from 'react';
import { UserSettings } from '../types';

interface SettingsModalProps {
  settings: UserSettings;
  onSave: (newSettings: UserSettings) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ settings, onSave, onClose }) => {
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>(settings.tempUnit);
  const [windUnit, setWindUnit] = useState<'km/h' | 'mph'>(settings.windUnit);
  const [defaultLocation, setDefaultLocation] = useState(settings.defaultLocation);

  const handleSave = () => {
    onSave({ tempUnit, windUnit, defaultLocation });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-800 border border-slate-700 w-full max-w-md rounded-3xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-white">App Settings</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          {/* Temperature Unit */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-3">Temperature Unit</label>
            <div className="flex bg-slate-900 rounded-xl p-1">
              <button 
                onClick={() => setTempUnit('C')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${tempUnit === 'C' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                Celsius (°C)
              </button>
              <button 
                onClick={() => setTempUnit('F')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${tempUnit === 'F' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                Fahrenheit (°F)
              </button>
            </div>
          </div>

          {/* Wind Speed Unit */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-3">Wind Speed Unit</label>
            <div className="flex bg-slate-900 rounded-xl p-1">
              <button 
                onClick={() => setWindUnit('km/h')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${windUnit === 'km/h' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                km/h
              </button>
              <button 
                onClick={() => setWindUnit('mph')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${windUnit === 'mph' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                mph
              </button>
            </div>
          </div>

          {/* Default Location */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-3">Default Location</label>
            <input 
              type="text" 
              value={defaultLocation}
              onChange={(e) => setDefaultLocation(e.target.value)}
              placeholder="Enter city name..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
            <p className="mt-2 text-xs text-slate-500 italic">This city will load automatically on startup if geolocation is unavailable.</p>
          </div>
        </div>

        <div className="mt-10 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-xl border border-slate-700 text-slate-400 hover:bg-slate-700/50 hover:text-white transition-all font-medium"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-all font-semibold shadow-lg shadow-indigo-500/20"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
