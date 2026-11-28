import React, { useState, useEffect } from 'react';
import {
  CloudSun,
  Droplets,
  Wind,
  CloudRain,
  Thermometer,
  Search,
  Loader2,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import { LanguageCode, WeatherResponse } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface WeatherSectionProps {
  language: LanguageCode;
}

const POPULAR_DISTRICTS = ['Mysuru', 'Pune', 'Ludhiana', 'Guntur', 'Indore', 'Varanasi'];

export const WeatherSection: React.FC<WeatherSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [query, setQuery] = useState('Mysuru');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [weather, setWeather] = useState<WeatherResponse | null>(null);

  const fetchWeather = async (searchName: string) => {
    const trimmed = searchName.trim();
    if (!trimmed) {
      setError('Please enter a village, town, or district name.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/weather?query=${encodeURIComponent(trimmed)}&lang=${encodeURIComponent(language)}`
      );
      const data = (await res.json()) as WeatherResponse & { error?: string };
      if (!res.ok || !data.current) {
        throw new Error(data.error || 'Could not fetch live weather for this location.');
      }
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach weather service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchWeather('Mysuru');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-5">
        <div>
          <h2 className="text-2xl font-bold text-[#142619]">{t.nav.weather}</h2>
          <p className="text-sm sm:text-base text-[#3D5242] mt-1">
            Live meteorological data and 5-day forecast for your village, town, or district via Open-Meteo.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void fetchWeather(query);
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <MapPin className="w-5 h-5 text-[#3D5242] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter village, town, or district (e.g., Mandya, Nashik, Karnal)"
              aria-label="Village, town, or district name"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-base text-[#142619] placeholder:text-[#5B6F60] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[48px]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#166534] hover:bg-[#14532D] disabled:opacity-60 text-white font-semibold text-base transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            ) : (
              <Search className="w-5 h-5" aria-hidden="true" />
            )}
            <span>Get Live Weather</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#3D5242]">
          <span>Sample locations:</span>
          {POPULAR_DISTRICTS.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => {
                setQuery(city);
                void fetchWeather(city);
              }}
              className="px-2.5 py-1 rounded-lg bg-[#F2F6EE] hover:bg-[#E4EDE0] text-[#142619] font-medium transition-colors cursor-pointer"
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] text-sm flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {loading && !weather && (
        <div className="bg-white border border-[#DCE4D5] rounded-2xl p-10 flex items-center justify-center gap-3 text-[#3D5242]">
          <Loader2 className="w-5 h-5 animate-spin text-[#166534]" aria-hidden="true" />
          <span>Fetching live weather forecast...</span>
        </div>
      )}

      {weather && (
        <div className="space-y-6">
          {/* Current Weather Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 bg-white border border-[#DCE4D5] rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#3D5242]">
                  <span>{weather.source}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {weather.location.latitude.toFixed(2)}°N, {weather.location.longitude.toFixed(2)}°E
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#142619]">
                  {weather.location.name}
                  {weather.location.region ? `, ${weather.location.region}` : ''}
                </h3>
                <p className="text-sm text-[#3D5242]">{weather.location.country}</p>
              </div>

              <div className="flex items-end justify-between gap-4 py-3 border-y border-[#DCE4D5]">
                <div>
                  <span className="text-4xl sm:text-5xl font-bold font-mono tabular-nums text-[#142619]">
                    {Math.round(weather.current.temperatureC)}°C
                  </span>
                  <p className="text-base font-medium text-[#166534] mt-1">
                    {weather.current.condition}
                  </p>
                </div>
                <CloudSun className="w-14 h-14 text-[#CA8A04] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-xs text-[#5B6F60] font-mono tabular-nums">
                Observed: {weather.current.time.replace('T', ' ')}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="bg-white border border-[#DCE4D5] rounded-2xl p-5 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-sm text-[#3D5242]">
                  <Droplets className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                  <span>Humidity</span>
                </div>
                <p className="text-3xl font-bold font-mono tabular-nums text-[#142619] mt-3">
                  {weather.current.humidityPercent}%
                </p>
                <p className="text-xs text-[#5B6F60] mt-1">Relative air moisture</p>
              </div>

              <div className="bg-white border border-[#DCE4D5] rounded-2xl p-5 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-sm text-[#3D5242]">
                  <CloudRain className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                  <span>Rain Probability</span>
                </div>
                <p className="text-3xl font-bold font-mono tabular-nums text-[#142619] mt-3">
                  {weather.current.rainProbabilityPercent}%
                </p>
                <p className="text-xs text-[#5B6F60] mt-1">
                  Current rainfall: <span className="font-mono">{weather.current.precipitationMm} mm</span>
                </p>
              </div>

              <div className="bg-white border border-[#DCE4D5] rounded-2xl p-5 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-sm text-[#3D5242]">
                  <Wind className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                  <span>Wind Speed</span>
                </div>
                <p className="text-3xl font-bold font-mono tabular-nums text-[#142619] mt-3">
                  {weather.current.windSpeedKmh} <span className="text-base font-normal">km/h</span>
                </p>
                <p className="text-xs text-[#5B6F60] mt-1">
                  {weather.current.windSpeedKmh >= 15 ? 'Moderate breeze — caution for spraying' : 'Calm for morning field work'}
                </p>
              </div>

              <div className="bg-white border border-[#DCE4D5] rounded-2xl p-5 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-sm text-[#3D5242]">
                  <Thermometer className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                  <span>Today&apos;s Range</span>
                </div>
                <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#142619] mt-3">
                  {Math.round(weather.forecast[0]?.tempMinC ?? weather.current.temperatureC)}° /{' '}
                  {Math.round(weather.forecast[0]?.tempMaxC ?? weather.current.temperatureC)}°C
                </p>
                <p className="text-xs text-[#5B6F60] mt-1">Min / Max temperature</p>
              </div>
            </div>
          </div>

          {/* Farming Suggestions Based on Live Weather */}
          <div className="bg-[#FEF9E7] border border-[#EAB308]/35 rounded-2xl p-6 space-y-3">
            <h3 className="text-lg font-bold text-[#142619]">
              Farming Suggestions for Today&apos;s Weather
            </h3>
            <ul className="space-y-2.5">
              {weather.farmingAdvice.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-[#142619]">
                  <span className="font-mono font-semibold text-[#854D0E] mt-0.5">0{i + 1}.</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 5-Day Forecast Table */}
          <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#142619]">5-Day Weather Forecast</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {weather.forecast.map((day) => {
                const dateLabel = new Date(day.date + 'T00:00:00').toLocaleDateString('en-IN', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                });
                return (
                  <div
                    key={day.date}
                    className="p-4 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] space-y-2.5"
                  >
                    <p className="text-sm font-bold text-[#142619]">{dateLabel}</p>
                    <p className="text-xs text-[#166534] font-medium min-h-[32px]">{day.condition}</p>
                    <div className="pt-2 border-t border-[#DCE4D5] space-y-1 text-xs text-[#3D5242]">
                      <div className="flex justify-between">
                        <span>Temp</span>
                        <span className="font-mono tabular-nums font-semibold text-[#142619]">
                          {Math.round(day.tempMinC)}° – {Math.round(day.tempMaxC)}°C
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rain Prob</span>
                        <span className="font-mono tabular-nums font-semibold text-[#142619]">
                          {day.rainProbabilityPercent}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rain Sum</span>
                        <span className="font-mono tabular-nums">{day.precipitationSumMm} mm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Max Wind</span>
                        <span className="font-mono tabular-nums">{Math.round(day.windSpeedMaxKmh)} km/h</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
