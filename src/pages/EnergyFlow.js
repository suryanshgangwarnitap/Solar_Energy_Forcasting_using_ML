import React, { useState, useEffect } from 'react';
import { Zap, Sun, Battery, Home, ArrowRight, ArrowLeft } from 'lucide-react';

const EnergyFlow = () => {
  const [flowData, setFlowData] = useState({
    solarToBattery: 1200,
    solarToLoad: 800,
    batteryToLoad: 400,
    gridToLoad: 0,
    batteryCharge: 78,
    solarGeneration: 2000,
    totalLoad: 1200
  });

  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlowData(prev => ({
        ...prev,
        solarGeneration: Math.max(0, prev.solarGeneration + (Math.random() - 0.5) * 100),
        totalLoad: Math.max(500, prev.totalLoad + (Math.random() - 0.5) * 50),
        batteryCharge: Math.max(0, Math.min(100, prev.batteryCharge + (Math.random() - 0.5) * 1)),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const calculateFlows = () => {
    const { solarGeneration, totalLoad, batteryCharge } = flowData;
    
    let solarToLoad = Math.min(solarGeneration, totalLoad);
    let solarToBattery = solarGeneration - solarToLoad;
    let batteryToLoad = Math.max(0, totalLoad - solarToLoad);
    let gridToLoad = Math.max(0, totalLoad - solarToLoad - batteryToLoad);

    return {
      solarToLoad,
      solarToBattery,
      batteryToLoad,
      gridToLoad
    };
  };

  const flows = calculateFlows();

  const FlowArrow = ({ from, to, power, color, direction = 'right' }) => (
    <div className="flex items-center space-x-2">
      <div className="flex items-center space-x-1">
        {direction === 'right' ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
        <span className="text-sm font-medium" style={{ color }}>
          {power.toFixed(0)} W
        </span>
      </div>
    </div>
  );

  const ComponentCard = ({ title, icon: Icon, value, unit, color, className = '' }) => (
    <div className={`card p-4 text-center ${className}`}>
      <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-lg" style={{ backgroundColor: color + '20' }}>
        <Icon size={24} style={{ color }} />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
      <p className="text-2xl font-bold" style={{ color }}>
        {value.toFixed(0)} {unit}
      </p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Energy Flow</h1>
        <p className="text-gray-600 dark:text-gray-400">Real-time energy flow visualization</p>
      </div>

      {/* Energy Flow Diagram */}
      <div className="card p-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
          Energy Flow Diagram
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Solar Panel */}
          <div className="space-y-4">
            <ComponentCard
              title="Solar Panels"
              icon={Sun}
              value={flowData.solarGeneration}
              unit="W"
              color="#fbbf24"
            />
            
            <div className="space-y-2">
              <FlowArrow
                from="solar"
                to="load"
                power={flows.solarToLoad}
                color="#fbbf24"
              />
              <FlowArrow
                from="solar"
                to="battery"
                power={flows.solarToBattery}
                color="#fbbf24"
              />
            </div>
          </div>

          {/* Battery */}
          <div className="space-y-4">
            <ComponentCard
              title="Battery Storage"
              icon={Battery}
              value={flowData.batteryCharge}
              unit="%"
              color="#22c55e"
            />
            
            <div className="space-y-2">
              <FlowArrow
                from="battery"
                to="load"
                power={flows.batteryToLoad}
                color="#22c55e"
              />
            </div>
          </div>

          {/* Load */}
          <div className="space-y-4">
            <ComponentCard
              title="Load"
              icon={Home}
              value={flowData.totalLoad}
              unit="W"
              color="#3b82f6"
            />
            
            <div className="space-y-2">
              {flows.gridToLoad > 0 && (
                <FlowArrow
                  from="grid"
                  to="load"
                  power={flows.gridToLoad}
                  color="#64748b"
                />
              )}
            </div>
          </div>
        </div>

        {/* Grid Connection */}
        {flows.gridToLoad > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-center space-x-4">
              <ComponentCard
                title="Grid"
                icon={Zap}
                value={flows.gridToLoad}
                unit="W"
                color="#64748b"
                className="w-48"
              />
            </div>
          </div>
        )}
      </div>

      {/* Flow Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-4">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            Solar Efficiency
          </h3>
          <p className="text-2xl font-bold text-solar-600 dark:text-solar-400">
            {((flows.solarToLoad / flowData.solarGeneration) * 100).toFixed(1)}%
          </p>
        </div>

        <div className="card p-4">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            Battery Usage
          </h3>
          <p className="text-2xl font-bold text-battery-600 dark:text-battery-400">
            {((flows.batteryToLoad / flowData.totalLoad) * 100).toFixed(1)}%
          </p>
        </div>

        <div className="card p-4">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            Grid Dependency
          </h3>
          <p className="text-2xl font-bold text-grid-600 dark:text-grid-400">
            {((flows.gridToLoad / flowData.totalLoad) * 100).toFixed(1)}%
          </p>
        </div>

        <div className="card p-4">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            Total Efficiency
          </h3>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {(((flows.solarToLoad + flows.batteryToLoad) / flowData.totalLoad) * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Energy Flow Details */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Energy Flow Details
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-solar-50 dark:bg-solar-900/20 rounded-lg">
            <div className="flex items-center space-x-3">
              <Sun size={20} className="text-solar-600 dark:text-solar-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Solar to Load
              </span>
            </div>
            <span className="text-sm font-bold text-solar-600 dark:text-solar-400">
              {flows.solarToLoad.toFixed(0)} W
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-solar-50 dark:bg-solar-900/20 rounded-lg">
            <div className="flex items-center space-x-3">
              <Sun size={20} className="text-solar-600 dark:text-solar-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Solar to Battery
              </span>
            </div>
            <span className="text-sm font-bold text-solar-600 dark:text-solar-400">
              {flows.solarToBattery.toFixed(0)} W
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-battery-50 dark:bg-battery-900/20 rounded-lg">
            <div className="flex items-center space-x-3">
              <Battery size={20} className="text-battery-600 dark:text-battery-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Battery to Load
              </span>
            </div>
            <span className="text-sm font-bold text-battery-600 dark:text-battery-400">
              {flows.batteryToLoad.toFixed(0)} W
            </span>
          </div>

          {flows.gridToLoad > 0 && (
            <div className="flex items-center justify-between p-3 bg-grid-50 dark:bg-grid-900/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <Zap size={20} className="text-grid-600 dark:text-grid-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Grid to Load
                </span>
              </div>
              <span className="text-sm font-bold text-grid-600 dark:text-grid-400">
                {flows.gridToLoad.toFixed(0)} W
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnergyFlow; 