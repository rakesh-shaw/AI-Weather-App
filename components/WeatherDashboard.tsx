
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { WeatherData, UserSettings } from '../types';
import WeatherIcon from './WeatherIcon';

interface DashboardProps {
  data: WeatherData;
  settings: UserSettings;
}

const WeatherDashboard: React.FC<DashboardProps> = ({ data, settings }) => {
  const chartData = data.forecast.map(f => ({
    name: f.day,
    temp: f.temp
  }));

  const unit = `°${settings.tempUnit}`;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header & Current Temp */}
      <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 border border-slate-700/50 flex flex-col md:flex-row items-center justify-between">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-semibold text-slate-300">{data.location}</h2>
          <div className="flex items-center justify-center md:justify-start mt-2">
            <span className="text-8xl font-bold tracking-tighter">{data.temperature}{unit}</span>
            <div className="ml-6">
              <WeatherIcon condition={data.condition} className="w-16 h-16" />
              <p className="text-xl text-slate-400 capitalize">{data.condition}</p>
            </div>
          </div>
          <div className="mt-4 flex gap-4 justify-center md:justify-start text-slate-400">
            <span>H: {data.high}{unit}</span>
            <span>L: {data.low}{unit}</span>
          </div>
        </div>

        <div className="mt-8 md:mt-0 grid grid-cols-2 gap-4 w-full md:w-auto">
          {[
            { label: 'Humidity', value: `${data.humidity}%` },
            { label: 'Wind', value: data.windSpeed },
            { label: 'Visibility', value: data.visibility },
            { label: 'UV Index', value: data.uvIndex },
          ].map((item, i) => (
            <div key={i} className="bg-slate-900/40 p-4 rounded-2xl border border-slate-700/30 text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</p>
              <p className="text-lg font-medium text-slate-200">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Insights Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-br from-indigo-600/20 to-blue-600/10 rounded-3xl p-6 border border-indigo-500/20">
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-5 h-5 text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 10V5a1 1 0 112 0v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5z" />
              </svg>
              <h3 className="text-lg font-semibold text-indigo-300">AI Weather Insights</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">{data.aiInsights.summary}</p>
            
            <div className="bg-slate-900/40 rounded-2xl p-4 border border-indigo-500/10 mb-6">
              <h4 className="text-sm font-medium text-indigo-400 uppercase tracking-wider mb-2">Style Guide</h4>
              <p className="text-slate-300">{data.aiInsights.clothingAdvice}</p>
            </div>

            <h4 className="text-sm font-medium text-indigo-400 uppercase tracking-wider mb-3">Recommended Activities</h4>
            <div className="flex flex-wrap gap-2">
              {data.aiInsights.activitySuggestions.map((act, i) => (
                <span key={i} className="px-4 py-2 bg-indigo-500/10 rounded-full text-indigo-300 border border-indigo-500/20 text-sm">
                  {act}
                </span>
              ))}
            </div>
          </div>

          {/* Temperature Chart */}
          <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-slate-300 mb-6">Temperature Trend ({unit})</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#f1f5f9' }}
                    itemStyle={{ color: '#6366f1' }}
                    formatter={(value: any) => [`${value}${unit}`, 'Temperature']}
                  />
                  <Area type="monotone" dataKey="temp" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* 5-Day Forecast Sidebar */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-slate-300 mb-6">5-Day Forecast</h3>
            <div className="space-y-4">
              {data.forecast.map((day, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-700/30 transition-colors">
                  <span className="w-12 text-slate-400 font-medium">{day.day}</span>
                  <WeatherIcon condition={day.condition} className="w-8 h-8" />
                  <span className="w-12 text-right font-bold text-slate-200">{day.temp}{unit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Grounding Sources */}
          {data.sources.length > 0 && (
            <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-6 border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4">Verification Sources</h3>
              <ul className="space-y-2">
                {data.sources.map((source, i) => (
                  <li key={i}>
                    <a 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 line-clamp-1"
                    >
                      <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
