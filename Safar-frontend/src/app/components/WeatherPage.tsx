import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Cloud, CloudRain, CloudSnow, Sun, Wind,
  Droplets, Thermometer, Eye, Sparkles,
  Calendar, Search, Loader2, MapPin, RefreshCw
} from 'lucide-react';
import BackButton from './BackButton';
import { getWeather, getForecast } from '../../api/weather';

interface CurrentWeather {
  temp: number;
  feels_like?: number;
  condition: string;
  description?: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
}

interface ForecastDay {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
}

function WeatherIcon({ condition, className }: { condition: string; className?: string }) {
  const c = condition.toLowerCase();
  if (c.includes('snow'))                           return <CloudSnow className={className} />;
  if (c.includes('rain') || c.includes('drizzle')) return <CloudRain className={className} />;
  if (c.includes('cloud'))                          return <Cloud className={className} />;
  return <Sun className={className} />;
}

function getForecastGradient(condition: string) {
  const c = condition.toLowerCase();
  if (c.includes('snow'))                           return 'from-blue-200 to-blue-400';
  if (c.includes('rain') || c.includes('drizzle')) return 'from-blue-400 to-blue-600';
  if (c.includes('cloud'))                          return 'from-gray-300 to-gray-500';
  return 'from-yellow-400 to-orange-500';
}

export default function WeatherPage() {
  const [city, setCity]         = useState('');
  const [searched, setSearched] = useState('');
  const [current, setCurrent]   = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const handleSearch = async (destination = city) => {
    if (!destination.trim()) return;
    setLoading(true);
    setError('');
    setCurrent(null);
    setForecast([]);
    setSearched(destination.trim());

    try {
      const [weatherRes, forecastRes] = await Promise.allSettled([
        getWeather(destination.trim()),
        getForecast(destination.trim()),
      ]);

      // Current weather
      if (weatherRes.status === 'fulfilled') {
        const w = weatherRes.value.data?.data?.weather
          || weatherRes.value.data?.data
          || weatherRes.value.data;

        setCurrent({
          temp:        Math.round(w.temperature ?? w.temp ?? w.main?.temp ?? 0),
          feels_like:  Math.round(w.feelsLike ?? w.feels_like ?? w.main?.feels_like ?? 0),
          condition:   w.description ?? w.condition ?? w.weather?.[0]?.main ?? 'Clear',
          description: w.description ?? w.weather?.[0]?.description ?? '',
          humidity:    w.humidity ?? w.main?.humidity ?? 0,
          windSpeed:   Math.round(w.windSpeed ?? w.wind?.speed ?? 0),
          visibility:  Math.round((w.visibility ?? 10000) / 1000),
        });
      } else {
        setError('Could not fetch weather data. Check the city name and try again.');
      }

      // Forecast
      if (forecastRes.status === 'fulfilled') {
        const raw: any[] = forecastRes.value.data?.data?.forecast
          ?? forecastRes.value.data?.forecast
          ?? forecastRes.value.data?.data?.list
          ?? forecastRes.value.data?.list
          ?? [];

        const days: ForecastDay[] = raw.slice(0, 6).map((item: any) => {
          const dt = new Date(item.date ?? item.dt_txt ?? item.dt * 1000);
          return {
            day:       dt.toLocaleDateString('en-US', { weekday: 'short' }),
            date:      dt.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
            high:      Math.round(item.tempMax ?? item.high ?? item.temp_max ?? item.main?.temp_max ?? 0),
            low:       Math.round(item.tempMin ?? item.low  ?? item.temp_min ?? item.main?.temp_min ?? 0),
            condition: item.description ?? item.condition ?? item.weather?.[0]?.main ?? 'Clear',
          };
        });
        setForecast(days);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  const getSuggestions = (cond: string, temp: number) => {
    const c = cond.toLowerCase();
    const suggestions = [];

    if (temp > 25)
      suggestions.push({ title: 'Stay Hydrated', description: "It's warm out — carry water and wear light, breathable clothing.", icon: <Droplets className="w-6 h-6" />, color: 'from-yellow-500 to-orange-500' });
    else if (temp < 10)
      suggestions.push({ title: 'Bundle Up', description: 'Cold temperatures expected. Pack thermals, a warm jacket, and gloves.', icon: <Thermometer className="w-6 h-6" />, color: 'from-blue-500 to-teal-500' });
    else
      suggestions.push({ title: 'Layer Your Clothing', description: `Comfortable at ${temp}°C but can vary. Dressing in layers gives you flexibility.`, icon: <Thermometer className="w-6 h-6" />, color: 'from-blue-500 to-teal-500' });

    if (c.includes('rain') || c.includes('drizzle'))
      suggestions.push({ title: 'Carry Rain Gear', description: 'Rain is expected. Pack a waterproof jacket or umbrella for outdoor activities.', icon: <CloudRain className="w-6 h-6" />, color: 'from-blue-600 to-indigo-600' });
    else if (c.includes('sun') || c.includes('clear'))
      suggestions.push({ title: 'Perfect for Sightseeing', description: 'Clear skies make this a great day to explore outdoor attractions and landmarks.', icon: <Sun className="w-6 h-6" />, color: 'from-yellow-400 to-orange-500' });
    else
      suggestions.push({ title: 'Good Conditions Overall', description: 'Weather is decent for most activities. Keep an eye on updates throughout the day.', icon: <Cloud className="w-6 h-6" />, color: 'from-gray-400 to-gray-600' });

    suggestions.push({ title: 'Best Photography Time', description: 'Early morning (7–9 AM) often offers the clearest skies and beautiful golden light.', icon: <Eye className="w-6 h-6" />, color: 'from-purple-500 to-pink-500' });
    suggestions.push({ title: 'Check Local Forecasts', description: 'Weather can change quickly. Check local forecasts on the day of your activities.', icon: <Sparkles className="w-6 h-6" />, color: 'from-teal-500 to-green-500' });

    return suggestions;
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <BackButton to="/itinerary" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-teal-100 text-blue-700 mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Live Weather Data</span>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">Weather Forecast</h1>
          <p className="text-xl text-gray-600">
            Search any destination to get real-time weather and travel tips.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex gap-3 mb-10"
        >
          <div className="flex-1 flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-5 py-4 shadow-sm focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-100 transition-all">
            <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              value={city}
              onChange={e => setCity(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter destination (e.g. Shimla, Goa, Manali…)"
              className="flex-1 outline-none text-gray-800 placeholder-gray-400 bg-transparent"
            />
            {city && (
              <button onClick={() => setCity('')} className="text-gray-400 hover:text-gray-600">✕</button>
            )}
          </div>
          <button
            onClick={() => handleSearch()}
            disabled={loading || !city.trim()}
            className="px-6 py-4 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-2xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2 font-medium shadow-lg"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
            Search
          </button>
        </motion.div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8 flex items-center justify-between"
          >
            <p className="text-red-600">{error}</p>
            <button
              onClick={() => handleSearch()}
              className="flex items-center gap-2 text-red-500 hover:text-red-700 text-sm font-medium"
            >
              <RefreshCw className="w-4 h-4" /> Retry
            </button>
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400 gap-4">
            <Loader2 className="w-12 h-12 animate-spin text-teal-500" />
            <p>Fetching weather for <span className="font-medium text-gray-600">{searched}</span>…</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && !current && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-gray-400"
          >
            <Cloud className="w-20 h-20 mx-auto mb-4 text-gray-200" />
            <p className="text-lg">Enter a destination above to see the weather forecast.</p>
          </motion.div>
        )}

        {/* Results */}
        {!loading && current && (
          <>
            {/* Current Weather Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-blue-500 via-blue-600 to-teal-600 rounded-3xl p-8 md:p-12 mb-12 text-white shadow-2xl relative overflow-hidden"
            >
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-8xl font-light">{current.temp}°</div>
                    <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                      <WeatherIcon condition={current.condition} className="w-10 h-10" />
                    </div>
                  </div>
                  <h2 className="text-3xl mb-1 capitalize">{current.condition}</h2>
                  {current.description && (
                    <p className="text-white/80 text-sm capitalize mb-2">{current.description}</p>
                  )}
                  <div className="flex items-center gap-2 text-white/80">
                    <MapPin className="w-4 h-4" />
                    <span className="capitalize">{searched}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70 mt-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                  </div>
                  {current.feels_like != null && (
                    <p className="text-white/60 text-sm mt-2">Feels like {current.feels_like}°C</p>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-6">
                  {[
                    { icon: <Droplets className="w-8 h-8" />, label: 'Humidity',   value: `${current.humidity}%`      },
                    { icon: <Wind      className="w-8 h-8" />, label: 'Wind',       value: `${current.windSpeed} km/h` },
                    { icon: <Eye       className="w-8 h-8" />, label: 'Visibility', value: `${current.visibility} km`  },
                  ].map(stat => (
                    <div key={stat.label} className="text-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white mb-3 mx-auto">
                        {stat.icon}
                      </div>
                      <p className="text-white/70 text-sm mb-1">{stat.label}</p>
                      <p className="text-2xl font-light">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Forecast */}
            {forecast.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-12"
              >
                <h2 className="text-3xl mb-6">{forecast.length}-Day Forecast</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {forecast.map((day: ForecastDay, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.05, duration: 0.5 }}
                      whileHover={{ y: -8, scale: 1.05 }}
                      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                    >
                      <p className="text-sm text-gray-500 mb-1">{day.date}</p>
                      <h3 className="text-lg font-semibold mb-4">{day.day}</h3>
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getForecastGradient(day.condition)} flex items-center justify-center text-white mb-4 mx-auto`}>
                        <WeatherIcon condition={day.condition} className="w-8 h-8" />
                      </div>
                      <p className="text-sm text-gray-600 mb-3 text-center">{day.condition}</p>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-xl font-semibold">{day.high}°</span>
                        <span className="text-gray-400">/</span>
                        <span className="text-lg text-gray-500">{day.low}°</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* AI Travel Suggestions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl">Travel Suggestions</h2>
                <div className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-100 to-teal-100 text-blue-700 text-sm">
                  Based on Current Weather
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {getSuggestions(current.condition, current.temp).map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        {s.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{s.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Temperature Advisory */}
            {current.temp < 15 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-12 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 border-2 border-orange-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center text-white flex-shrink-0">
                    <Thermometer className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-orange-900">Temperature Advisory</h3>
                    <p className="text-orange-800 leading-relaxed">
                      Temperatures in <span className="font-medium capitalize">{searched}</span> are currently {current.temp}°C.
                      It may get significantly colder after sunset. Carry warm clothing for evening activities.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}