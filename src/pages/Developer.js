import React, { useState } from 'react';
import { Code, Play, Database, Bug, Settings, Terminal } from 'lucide-react';

const Developer = () => {
  const [apiEndpoint, setApiEndpoint] = useState('/get_realtime_status');
  const [apiResponse, setApiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [logs, setLogs] = useState([
    { id: 1, level: 'info', message: 'System initialized successfully', timestamp: '2024-01-08 15:30:00' },
    { id: 2, level: 'debug', message: 'API connection established', timestamp: '2024-01-08 15:30:01' },
    { id: 3, level: 'warning', message: 'Battery charge below 20%', timestamp: '2024-01-08 15:30:05' },
    { id: 4, level: 'error', message: 'Failed to connect to weather API', timestamp: '2024-01-08 15:30:10' }
  ]);

  const [simulationData, setSimulationData] = useState({
    solarGeneration: 2500,
    batteryCharge: 75,
    loadDemand: 1800,
    weatherCondition: 'sunny'
  });

  const testApiEndpoint = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockResponse = {
        status: 'success',
        data: {
          solar_generation: 2450,
          battery_charge: 78,
          current_load: 1800,
          grid_usage: 0,
          energy_source: 'solar',
          timestamp: new Date().toISOString()
        }
      };
      
      setApiResponse(JSON.stringify(mockResponse, null, 2));
      setLogs(prev => [...prev, {
        id: Date.now(),
        level: 'info',
        message: `API test successful: ${apiEndpoint}`,
        timestamp: new Date().toLocaleString()
      }]);
    } catch (error) {
      setApiResponse(JSON.stringify({ error: 'API test failed' }, null, 2));
      setLogs(prev => [...prev, {
        id: Date.now(),
        level: 'error',
        message: `API test failed: ${error.message}`,
        timestamp: new Date().toLocaleString()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateEnergyFlow = () => {
    const newData = {
      solarGeneration: Math.max(0, simulationData.solarGeneration + (Math.random() - 0.5) * 500),
      batteryCharge: Math.max(0, Math.min(100, simulationData.batteryCharge + (Math.random() - 0.5) * 5)),
      loadDemand: Math.max(500, simulationData.loadDemand + (Math.random() - 0.5) * 200),
      weatherCondition: ['sunny', 'cloudy', 'rainy'][Math.floor(Math.random() * 3)]
    };
    
    setSimulationData(newData);
    setLogs(prev => [...prev, {
      id: Date.now(),
      level: 'info',
      message: `Energy flow simulation updated: ${newData.solarGeneration.toFixed(0)}W solar, ${newData.batteryCharge.toFixed(1)}% battery`,
      timestamp: new Date().toLocaleString()
    }]);
  };

  const getLogLevelColor = (level) => {
    switch (level) {
      case 'error': return 'text-red-600 dark:text-red-400';
      case 'warning': return 'text-yellow-600 dark:text-yellow-400';
      case 'info': return 'text-blue-600 dark:text-blue-400';
      case 'debug': return 'text-gray-600 dark:text-gray-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getLogLevelIcon = (level) => {
    switch (level) {
      case 'error': return '🔴';
      case 'warning': return '🟡';
      case 'info': return '🔵';
      case 'debug': return '⚪';
      default: return '⚪';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Developer Tools</h1>
        <p className="text-gray-600 dark:text-gray-400">API testing and system debugging</p>
      </div>

      {/* API Testing */}
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Database className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">API Testing</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              API Endpoint
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={apiEndpoint}
                onChange={(e) => setApiEndpoint(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="/get_realtime_status"
              />
              <button
                onClick={testApiEndpoint}
                disabled={isLoading}
                className="btn-primary flex items-center space-x-2"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <Play size={16} />
                )}
                <span>Test</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Response
            </label>
            <textarea
              value={apiResponse}
              readOnly
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono text-sm"
              placeholder="API response will appear here..."
            />
          </div>
        </div>
      </div>

      {/* Simulation Tools */}
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Settings className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Simulation Tools</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Energy Flow Simulation</h4>
            
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                Solar Generation (W)
              </label>
              <input
                type="range"
                min="0"
                max="5000"
                value={simulationData.solarGeneration}
                onChange={(e) => setSimulationData(prev => ({ ...prev, solarGeneration: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>0W</span>
                <span>{simulationData.solarGeneration}W</span>
                <span>5000W</span>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                Battery Charge (%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={simulationData.batteryCharge}
                onChange={(e) => setSimulationData(prev => ({ ...prev, batteryCharge: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>0%</span>
                <span>{simulationData.batteryCharge}%</span>
                <span>100%</span>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                Load Demand (W)
              </label>
              <input
                type="range"
                min="0"
                max="3000"
                value={simulationData.loadDemand}
                onChange={(e) => setSimulationData(prev => ({ ...prev, loadDemand: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>0W</span>
                <span>{simulationData.loadDemand}W</span>
                <span>3000W</span>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                Weather Condition
              </label>
              <select
                value={simulationData.weatherCondition}
                onChange={(e) => setSimulationData(prev => ({ ...prev, weatherCondition: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="sunny">Sunny</option>
                <option value="cloudy">Cloudy</option>
                <option value="rainy">Rainy</option>
              </select>
            </div>

            <button
              onClick={simulateEnergyFlow}
              className="btn-primary w-full"
            >
              Run Simulation
            </button>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Quick Actions</h4>
            
            <div className="space-y-2">
              <button className="w-full btn-secondary text-left">
                Generate Test Data
              </button>
              <button className="w-full btn-secondary text-left">
                Clear Cache
              </button>
              <button className="w-full btn-secondary text-left">
                Reset System
              </button>
              <button className="w-full btn-secondary text-left">
                Export Logs
              </button>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Current Simulation</h5>
              <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                <div>Solar: {simulationData.solarGeneration}W</div>
                <div>Battery: {simulationData.batteryCharge}%</div>
                <div>Load: {simulationData.loadDemand}W</div>
                <div>Weather: {simulationData.weatherCondition}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Debug Logs */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Bug className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Debug Logs</h3>
          </div>
          <button className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
            Clear Logs
          </button>
        </div>
        
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded">
              <span className="text-sm">{getLogLevelIcon(log.level)}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${getLogLevelColor(log.level)}`}>
                  {log.message}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {log.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Terminal className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">System Status</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">API Connection</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Connected</p>
          </div>

          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">Database</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Online</p>
          </div>

          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">Weather API</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Limited</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Developer; 