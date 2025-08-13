import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Zap, Power, Clock, Settings } from 'lucide-react';

const LoadManagement = () => {
  const [loads, setLoads] = useState([
    { id: 1, name: 'Refrigerator', power: 150, status: 'on', priority: 'high' },
    { id: 2, name: 'Air Conditioner', power: 2000, status: 'on', priority: 'medium' },
    { id: 3, name: 'Washing Machine', power: 500, status: 'off', priority: 'low' },
    { id: 4, name: 'Dishwasher', power: 1800, status: 'off', priority: 'low' },
    { id: 5, name: 'TV & Entertainment', power: 200, status: 'on', priority: 'medium' },
    { id: 6, name: 'Lighting', power: 100, status: 'on', priority: 'high' }
  ]);

  const [totalLoad, setTotalLoad] = useState(2450);

  const toggleLoad = (id) => {
    setLoads(prev => prev.map(load => 
      load.id === id 
        ? { ...load, status: load.status === 'on' ? 'off' : 'on' }
        : load
    ));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'low': return 'text-green-600 dark:text-green-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusColor = (status) => {
    return status === 'on' 
      ? 'text-green-600 dark:text-green-400' 
      : 'text-gray-400 dark:text-gray-500';
  };

  const chartData = loads.map(load => ({
    name: load.name,
    power: load.status === 'on' ? load.power : 0
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Load Management</h1>
        <p className="text-gray-600 dark:text-gray-400">Monitor and control connected loads</p>
      </div>

      {/* Total Load KPI */}
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Total Load</h3>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {totalLoad.toFixed(0)} W
            </p>
          </div>
          <div className="flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-lg">
            <Power className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </div>
      </div>

      {/* Load Chart */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Load Distribution
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="power" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Load List */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Connected Loads
        </h3>
        <div className="space-y-3">
          {loads.map((load) => (
            <div key={load.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg">
                  <Zap className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    {load.name}
                  </h4>
                  <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                    <span>{load.power} W</span>
                    <span className={`${getPriorityColor(load.priority)}`}>
                      {load.priority} priority
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`text-sm font-medium ${getStatusColor(load.status)}`}>
                  {load.status.toUpperCase()}
                </span>
                <button
                  onClick={() => toggleLoad(load.id)}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    load.status === 'on'
                      ? 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/20 dark:text-red-400'
                      : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400'
                  }`}
                >
                  {load.status === 'on' ? 'Turn Off' : 'Turn On'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Load Scheduling */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Load Scheduling
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Schedule Loads
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-gray-900 dark:text-white">Enable smart scheduling</span>
              </div>
              <div className="flex items-center space-x-3">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-gray-900 dark:text-white">Prioritize essential loads</span>
              </div>
              <div className="flex items-center space-x-3">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-gray-900 dark:text-white">Auto-adjust based on solar availability</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Peak Hours Settings
            </h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Peak Hours Start
                </label>
                <input
                  type="time"
                  defaultValue="18:00"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Peak Hours End
                </label>
                <input
                  type="time"
                  defaultValue="22:00"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button className="btn-primary">
            Save Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoadManagement; 