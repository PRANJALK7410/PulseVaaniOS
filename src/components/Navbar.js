import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Stethoscope, 
  Users, 
  DollarSign, 
  Settings, 
  Wifi, 
  WifiOff,
  Activity
} from 'lucide-react';

const Navbar = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const location = useLocation();

  // Simulate offline/online status for demo
  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const navItems = [
    { path: '/doctor', icon: Stethoscope, label: 'Doctor Console' },
    { path: '/reception', icon: Users, label: 'Reception' },
    { path: '/finance', icon: DollarSign, label: 'Finance' },
    { path: '/admin', icon: Settings, label: 'Admin' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Title */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                  PulseVaaniOS
                </h1>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-item ${
                      isActive ? 'nav-item-active' : 'nav-item-inactive'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-2" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Online/Offline Status */}
          <div className="flex items-center space-x-4">
            <div className={`flex items-center px-4 py-2 rounded-xl text-sm font-medium shadow-sm ${
              isOnline 
                ? 'bg-gradient-to-r from-green-100 to-green-200 text-green-800 border border-green-300' 
                : 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 border border-red-300'
            }`}>
              {isOnline ? (
                <Wifi className="w-4 h-4 mr-2" />
              ) : (
                <WifiOff className="w-4 h-4 mr-2" />
              )}
              {isOnline ? 'Online' : 'Offline'}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-item ${
                    isActive ? 'nav-item-active' : 'nav-item-inactive'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 