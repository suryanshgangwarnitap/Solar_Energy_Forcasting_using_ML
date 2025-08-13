import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Zap, 
  Battery, 
  Settings, 
  BarChart3, 
  TrendingUp,
  Code,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose, currentPath }) => {
  const navigate = useNavigate();

  const navigationItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      visible: true
    },
    {
      name: 'Energy Flow',
      path: '/energy-flow',
      icon: Zap,
      visible: true
    },
    {
      name: 'Battery Management',
      path: '/battery',
      icon: Battery,
      visible: true
    },
    {
      name: 'Load Management',
      path: '/load',
      icon: BarChart3,
      visible: true
    },
    {
      name: 'Forecast & Analytics',
      path: '/forecast',
      icon: TrendingUp,
      visible: true
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: Settings,
      visible: true
    },
    {
      name: 'Developer',
      path: '/developer',
      icon: Code,
      visible: false // Hidden from regular users
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Solar Energy
          </h1>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="mt-8 px-4">
          <div className="space-y-2">
            {navigationItems.filter(item => item.visible).map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`
                    sidebar-item w-full justify-start
                    ${isActive ? 'active' : ''}
                  `}
                >
                  <Icon size={20} className="mr-3" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Sidebar; 