import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { 
  Sun, 
  Battery, 
  Zap, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

const Dashboard = () => {
  const [realTimeData, setRealTimeData] = useState({
    solarGeneration: 2450,
    batteryCharge: 78,
    currentLoad: 1800,
    gridUsage: 0,
    energySource: 'solar', // 'solar', 'battery', 'grid'
    switchReason: 'Optimal solar generation'
  });

  const [chartData, setChartData] = useState([]);
  const [recentEvents, setRecentEvents] = useState([]);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        solarGeneration: Math.max(0, prev.solarGeneration + (Math.random() - 0.5) * 100),
        batteryCharge: Math.max(0, Math.min(100, prev.batteryCharge + (Math.random() - 0.5) * 2)),
        currentLoad: Math.max(500, prev.currentLoad + (Math.random() - 0.5) * 200),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Generate chart data
  useEffect(() => {
    const generateChartData = () => {
      const data = [];
      const now = new Date();
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        data.push({
          time: time.getHours() + ':00',
          solar: Math.max(0, 2000 + Math.sin(i / 24 * Math.PI) * 1000 + (Math.random() - 0.5) * 200),
          consumption: 1500 + (Math.random() - 0.5) * 300,
          battery: Math.max(0, Math.min(100, 70 + Math.sin(i / 24 * Math.PI) * 20 + (Math.random() - 0.5) * 5))
        });
      }
      return data;
    };

    setChartData(generateChartData());
  }, []);

  // Generate recent events
  useEffect(() => {
    const events = [
      { id: 1, type: 'switch', message: 'Switched to solar power', time: '2 minutes ago', status: 'success' },
      { id: 2, type: 'battery', message: 'Battery charge at 78%', time: '5 minutes ago', status: 'info' },
      { id: 3, type: 'alert', message: 'High load detected', time: '10 minutes ago', status: 'warning' },
      { id: 4, type: 'switch', message: 'Switched to battery power', time: '15 minutes ago', status: 'success' },
      { id: 5, type: 'maintenance', message: 'System maintenance completed', time: '1 hour ago', status: 'info' }
    ];
    setRecentEvents(events);
  }, []);

  const energySourceData = [
    { name: 'Solar', value: realTimeData.solarGeneration, color: '#fbbf24' },
    { name: 'Battery', value: realTimeData.currentLoad - realTimeData.solarGeneration, color: '#22c55e' },
    { name: 'Grid', value: realTimeData.gridUsage, color: '#64748b' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-green-600 dark:text-green-400';
      case 'warning': return 'text-yellow-600 dark:text-yellow-400';
      case 'error': return 'text-red-600 dark:text-red-400';
      default: return 'text-blue-600 dark:text-blue-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <CheckCircle size={16} />;
      case 'warning': return <AlertTriangle size={16} />;
      case 'error': return <AlertTriangle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Real-time solar energy monitoring</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            realTimeData.energySource === 'solar' 
              ? 'bg-solar-100 text-solar-800 dark:bg-solar-900 dark:text-solar-200'
              : realTimeData.energySource === 'battery'
              ? 'bg-battery-100 text-battery-800 dark:bg-battery-900 dark:text-battery-200'
              : 'bg-grid-100 text-grid-800 dark:bg-grid-900 dark:text-grid-200'
          }`}>
            Using {realTimeData.energySource} power
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-solar-100 dark:bg-solar-900 rounded-lg mb-4">
            <Sun className="w-6 h-6 text-solar-600 dark:text-solar-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {realTimeData.solarGeneration.toFixed(0)} W
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Solar Generation</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-battery-100 dark:bg-battery-900 rounded-lg mb-4">
            <Battery className="w-6 h-6 text-battery-600 dark:text-battery-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {realTimeData.batteryCharge.toFixed(1)}%
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Battery Charge</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg mb-4">
            <Zap className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {realTimeData.currentLoad.toFixed(0)} W
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Current Load</p>
        </div>

        <div className="kpi-card">
          <div className="flex items-center justify-center w-12 h-12 bg-grid-100 dark:bg-grid-900 rounded-lg mb-4">
            <TrendingUp className="w-6 h-6 text-grid-600 dark:text-grid-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {realTimeData.gridUsage.toFixed(0)} W
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Grid Usage</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Solar vs Consumption Chart */}
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Solar Generation vs Consumption
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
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
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Consumption"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Battery Status Chart */}
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Battery Status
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
                dataKey="battery" 
                stroke="#22c55e" 
                fill="#22c55e" 
                fillOpacity={0.3}
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Energy Source Breakdown and Recent Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Energy Source Breakdown */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Energy Source Breakdown
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={energySourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {energySourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {energySourceData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {item.value.toFixed(0)} W
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Events */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Events
          </h3>
          <div className="space-y-3">
            {recentEvents.map((event) => (
              <div key={event.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className={`mt-0.5 ${getStatusColor(event.status)}`}>
                  {getStatusIcon(event.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {event.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {event.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Smart Decision Indicator */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Smart Decision Indicator
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`w-4 h-4 rounded-full ${
              realTimeData.energySource === 'solar' 
                ? 'bg-solar-500 animate-pulse-slow'
                : realTimeData.energySource === 'battery'
                ? 'bg-battery-500 animate-pulse-slow'
                : 'bg-grid-500 animate-pulse-slow'
            }`}></div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Currently using {realTimeData.energySource} power
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {realTimeData.switchReason}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 dark:text-gray-400">Efficiency</p>
            <p className="text-lg font-bold text-green-600 dark:text-green-400">
              {realTimeData.energySource === 'solar' ? '95%' : '87%'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 