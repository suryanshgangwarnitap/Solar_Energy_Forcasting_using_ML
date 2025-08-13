import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Cloud, Sun, CloudRain, Wind } from 'lucide-react';
import apiService from '../services/api';
import StatusPanel from '../components/StatusPanel';
import CurrentPrediction from '../components/CurrentPrediction';
import SensorForm from '../components/SensorForm';
import Toast from '../components/Toast';
import LocationDateSelector from '../components/LocationDateSelector';
import { useLocation } from '../contexts/LocationContext';

const Forecast = () => {
  const { location } = useLocation();
  const [forecastData, setForecastData] = useState([]);
  const [weatherData, setWeatherData] = useState({
    temperature: 24,
    humidity: 65,
    windSpeed: 12,
    irradiance: 850,
    condition: 'partly_cloudy'
  });
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const fetchForecastData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getDayForecast(
        location.date,
        location.latitude,
        location.longitude
      );
      
             if (response.forecast && Array.isArray(response.forecast)) {
         const formattedData = response.forecast.map(item => ({
           time: `${item.hr}:00`,
           solar: item.predicted_power || 0,
           consumption: 1500 + Math.sin((item.hr || 0) / 24 * Math.PI) * 500 + (Math.random() - 0.5) * 200, // Simulated consumption
           temperature: item.temperature || 0,
           irradiance: item.irradiance || 0,
           humidity: item.humidity || 0,
           datetime: item.datetime
         }));
        setForecastData(formattedData);
        
        // Update weather data with current hour data
        const currentHour = new Date().getHours();
        const currentData = response.forecast.find(item => item.hr === currentHour) || response.forecast[0];
        if (currentData) {
          setWeatherData({
            temperature: currentData.temperature || 24,
            humidity: currentData.humidity || 65,
            windSpeed: 12, // Not provided by API
            irradiance: currentData.irradiance || 850,
            condition: 'partly_cloudy' // Not provided by API
          });
        }
      } else {
        // Fallback to simulated data if API doesn't return expected format
        const generateForecastData = () => {
          const data = [];
          const now = new Date();
          
          for (let i = 0; i < 24; i++) {
            const time = new Date(now.getTime() + i * 60 * 60 * 1000);
            const hour = time.getHours();
            
            let solarGeneration = 0;
            let distanceFromPeak = 0;
            if (hour >= 6 && hour <= 18) {
              const peakHour = 12;
              distanceFromPeak = Math.abs(hour - peakHour);
              solarGeneration = Math.max(0, 3000 - (distanceFromPeak * 200) + (Math.random() - 0.5) * 300);
            }
            
            data.push({
              time: `${hour}:00`,
              solar: solarGeneration,
              consumption: 1500 + Math.sin(hour / 24 * Math.PI) * 500 + (Math.random() - 0.5) * 200,
              temperature: 20 + Math.sin(hour / 24 * Math.PI) * 8 + (Math.random() - 0.5) * 2,
              irradiance: Math.max(0, 1000 - (distanceFromPeak * 50) + (Math.random() - 0.5) * 100)
            });
          }
          return data;
        };
        setForecastData(generateForecastData());
      }
    } catch (err) {
      setError('Failed to fetch forecast data');
      console.error('Error fetching forecast data:', err);
      showToast('Failed to fetch forecast data', 'error');
      
      // Fallback to simulated data
      const generateForecastData = () => {
        const data = [];
        const now = new Date();
        
        for (let i = 0; i < 24; i++) {
          const time = new Date(now.getTime() + i * 60 * 60 * 1000);
          const hour = time.getHours();
          
          let solarGeneration = 0;
          let distanceFromPeak = 0;
          if (hour >= 6 && hour <= 18) {
            const peakHour = 12;
            distanceFromPeak = Math.abs(hour - peakHour);
            solarGeneration = Math.max(0, 3000 - (distanceFromPeak * 200) + (Math.random() - 0.5) * 300);
          }
          
          data.push({
            time: `${hour}:00`,
            solar: solarGeneration,
            consumption: 1500 + Math.sin(hour / 24 * Math.PI) * 500 + (Math.random() - 0.5) * 200,
            temperature: 20 + Math.sin(hour / 24 * Math.PI) * 8 + (Math.random() - 0.5) * 2,
            irradiance: Math.max(0, 1000 - (distanceFromPeak * 50) + (Math.random() - 0.5) * 100)
          });
        }
        return data;
      };
      setForecastData(generateForecastData());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecastData();
  }, [location.date, location.latitude, location.longitude]);

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'sunny': return <Sun size={24} className="text-yellow-500" />;
      case 'partly_cloudy': return <Cloud size={24} className="text-gray-500" />;
      case 'rainy': return <CloudRain size={24} className="text-blue-500" />;
      case 'windy': return <Wind size={24} className="text-gray-400" />;
      default: return <Sun size={24} className="text-yellow-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Forecast & Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400">AI-powered solar generation forecasts</p>
      </div>

             {/* Location & Date Selector */}
       <LocationDateSelector />

       {/* Status Panel */}
       <StatusPanel />

       {/* Current Prediction */}
       <CurrentPrediction />

      {/* Weather Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
            {getWeatherIcon(weatherData.condition)}
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {weatherData.temperature}°C
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Temperature</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg mb-4">
            <Cloud size={24} className="text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {weatherData.humidity}%
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Humidity</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg mb-4">
            <Wind size={24} className="text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {weatherData.windSpeed} km/h
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Wind Speed</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-solar-100 dark:bg-solar-900 rounded-lg mb-4">
            <Sun size={24} className="text-solar-600 dark:text-solar-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {weatherData.irradiance} W/m²
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Irradiance</p>
        </div>
      </div>

      {/* Forecast Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            24-Hour Solar Generation Forecast
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="solar" 
                stroke="#fbbf24" 
                strokeWidth={2}
                name="Solar Generation"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Consumption vs Generation Forecast
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="solar" 
                stroke="#fbbf24" 
                strokeWidth={2}
                name="Solar Generation"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="consumption" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Consumption"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          AI Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <TrendingUp size={20} className="text-green-600 dark:text-green-400 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Optimal Battery Charging
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Charge battery during peak solar hours (10:00-14:00) for maximum efficiency.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Sun size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Load Scheduling
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Schedule high-power loads during peak generation hours to minimize grid dependency.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <Cloud size={20} className="text-yellow-600 dark:text-yellow-400 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Weather Alert
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Cloudy conditions expected tomorrow. Consider reducing non-essential loads.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <TrendingUp size={20} className="text-purple-600 dark:text-purple-400 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Efficiency Optimization
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  System efficiency expected to reach 92% during optimal conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

             {/* Forecast Details */}
       <div className="card p-6">
         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
           Detailed Forecast
         </h3>
         {loading ? (
           <div className="flex items-center justify-center py-8">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
           </div>
         ) : error ? (
           <div className="text-center py-4">
             <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
             <button
               onClick={() => fetchForecastData()}
               className="mt-2 text-xs text-primary-600 dark:text-primary-400 hover:underline"
             >
               Retry
             </button>
           </div>
         ) : (
         <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 text-gray-600 dark:text-gray-400">Time</th>
                <th className="text-left py-2 text-gray-600 dark:text-gray-400">Solar (W)</th>
                <th className="text-left py-2 text-gray-600 dark:text-gray-400">Consumption (W)</th>
                <th className="text-left py-2 text-gray-600 dark:text-gray-400">Temperature (°C)</th>
                <th className="text-left py-2 text-gray-600 dark:text-gray-400">Irradiance (W/m²)</th>
              </tr>
            </thead>
                         <tbody>
               {forecastData.slice(0, 12).map((data, index) => (
                 <tr key={index} className="border-b border-gray-100 dark:border-gray-800">
                   <td className="py-2 text-gray-900 dark:text-white">{data.time || 'N/A'}</td>
                   <td className="py-2 text-solar-600 dark:text-solar-400">
                     {(data.solar || 0).toFixed(0)}
                   </td>
                   <td className="py-2 text-blue-600 dark:text-blue-400">
                     {(data.consumption || 0).toFixed(0)}
                   </td>
                   <td className="py-2 text-gray-900 dark:text-white">
                     {(data.temperature || 0).toFixed(1)}
                   </td>
                   <td className="py-2 text-gray-900 dark:text-white">
                     {(data.irradiance || 0).toFixed(0)}
                   </td>
                 </tr>
               ))}
                          </tbody>
           </table>
         </div>
         )}
       </div>

       {/* Sensor Data Prediction Form */}
       <div className="mt-6">
         <SensorForm onShowToast={showToast} />
       </div>

       {/* Toast Notification */}
       {toast && (
         <Toast
           message={toast.message}
           type={toast.type}
           onClose={() => setToast(null)}
         />
       )}
     </div>
   );
 };

export default Forecast; 