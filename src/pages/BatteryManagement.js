import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Battery, Settings, AlertTriangle, CheckCircle } from 'lucide-react';

const BatteryManagement = () => {
  const [batteryData, setBatteryData] = useState({
    currentCharge: 78,
    temperature: 25,
    voltage: 48.2,
    health: 95,
    cycles: 1250
  });

  const [thresholds, setThresholds] = useState({
    minCharge: 20,
    maxCharge: 90,
    minTemp: 10,
    maxTemp: 45
  });

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const generateChartData = () => {
      const data = [];
      const now = new Date();
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        data.push({
          time: time.getHours() + ':00',
          charge: Math.max(0, Math.min(100, 70 + Math.sin(i / 24 * Math.PI) * 20 + (Math.random() - 0.5) * 5)),
          temperature: 20 + Math.sin(i / 24 * Math.PI) * 10 + (Math.random() - 0.5) * 2
        });
      }
      return data;
    };

    setChartData(generateChartData());
  }, []);

  const handleThresholdChange = (key, value) => {
    setThresholds(prev => ({
      ...prev,
      [key]: parseInt(value)
    }));
  };

  const getBatteryStatus = () => {
    const { currentCharge, temperature } = batteryData;
    const { minCharge, maxCharge, minTemp, maxTemp } = thresholds;

    if (currentCharge < minCharge) return { status: 'low', message: 'Battery charge below minimum threshold' };
    if (currentCharge > maxCharge) return { status: 'high', message: 'Battery charge above maximum threshold' };
    if (temperature < minTemp) return { status: 'cold', message: 'Battery temperature too low' };
    if (temperature > maxTemp) return { status: 'hot', message: 'Battery temperature too high' };
    
    return { status: 'normal', message: 'Battery operating normally' };
  };

  const batteryStatus = getBatteryStatus();

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal': return 'text-green-600 dark:text-green-400';
      case 'low': return 'text-yellow-600 dark:text-yellow-400';
      case 'high': return 'text-yellow-600 dark:text-yellow-400';
      case 'cold': return 'text-blue-600 dark:text-blue-400';
      case 'hot': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'normal': return <CheckCircle size={20} />;
      default: return <AlertTriangle size={20} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Battery Management</h1>
        <p className="text-gray-600 dark:text-gray-400">Monitor and configure battery settings</p>
      </div>

      {/* Battery Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-battery-100 dark:bg-battery-900 rounded-lg mb-4">
            <Battery className="w-6 h-6 text-battery-600 dark:text-battery-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {batteryData.currentCharge.toFixed(1)}%
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Current Charge</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
            <Settings className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {batteryData.temperature.toFixed(1)}°C
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Temperature</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg mb-4">
            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {batteryData.health.toFixed(0)}%
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Health</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg mb-4">
            <Battery className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {batteryData.cycles.toLocaleString()}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Cycles</p>
        </div>
      </div>

      {/* Battery Status Alert */}
      <div className={`card p-4 border-l-4 ${
        batteryStatus.status === 'normal' 
          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
          : 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
      }`}>
        <div className="flex items-center space-x-3">
          <div className={getStatusColor(batteryStatus.status)}>
            {getStatusIcon(batteryStatus.status)}
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
              Battery Status
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {batteryStatus.message}
            </p>
          </div>
        </div>
      </div>

      {/* Battery Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Battery Charge History
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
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
              <Area 
                type="monotone" 
                dataKey="charge" 
                stroke="#22c55e" 
                fill="#22c55e" 
                fillOpacity={0.3}
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Temperature History
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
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
              <Area 
                type="monotone" 
                dataKey="temperature" 
                stroke="#3b82f6" 
                fill="#3b82f6" 
                fillOpacity={0.3}
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Threshold Settings */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Threshold Settings
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Charge Thresholds</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Minimum Charge (%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={thresholds.minCharge}
                  onChange={(e) => handleThresholdChange('minCharge', e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>0%</span>
                  <span>{thresholds.minCharge}%</span>
                  <span>50%</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Maximum Charge (%)
                </label>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={thresholds.maxCharge}
                  onChange={(e) => handleThresholdChange('maxCharge', e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>50%</span>
                  <span>{thresholds.maxCharge}%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Temperature Thresholds</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Minimum Temperature (°C)
                </label>
                <input
                  type="range"
                  min="-10"
                  max="30"
                  value={thresholds.minTemp}
                  onChange={(e) => handleThresholdChange('minTemp', e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>-10°C</span>
                  <span>{thresholds.minTemp}°C</span>
                  <span>30°C</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Maximum Temperature (°C)
                </label>
                <input
                  type="range"
                  min="30"
                  max="60"
                  value={thresholds.maxTemp}
                  onChange={(e) => handleThresholdChange('maxTemp', e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>30°C</span>
                  <span>{thresholds.maxTemp}°C</span>
                  <span>60°C</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button className="btn-primary">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default BatteryManagement; 