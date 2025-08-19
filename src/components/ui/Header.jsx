import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Select from './Select';
import { useTheme } from '../../hooks/useTheme';
import { useStore } from '../../contexts/StoreContext';

const Header = ({ onMenuToggle, isMenuOpen = false }) => {
  const location = useLocation();
  const { currentStore, setCurrentStore } = useStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  const storeOptions = [
    { id: 1, value: 'tienda-centro', label: 'Tienda Centro' },
    { id: 2, value: 'tienda-norte', label: 'Tienda Norte' },
    { id: 3, value: 'tienda-sur', label: 'Tienda Sur' },
    { id: 4, value: 'tienda-plaza', label: 'Tienda Plaza' },
  ];

  const notifications = [
    { id: 1, type: 'warning', message: 'Stock bajo: Coca Cola 500ml (5 unidades)', time: '5 min' },
    { id: 2, type: 'success', message: 'Venta registrada: $45.50', time: '12 min' },
    { id: 3, type: 'error', message: 'Error de sincronización en Tienda Norte', time: '1 hora' },
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'warning': return 'AlertTriangle';
      case 'success': return 'CheckCircle';
      case 'error': return 'XCircle';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'warning': return 'text-warning';
      case 'success': return 'text-success';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const unreadCount = notifications?.length;

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-card border-b border-border z-50">
      <div className="flex items-center justify-between h-full px-4">
        {/* Left Section - Menu Toggle */}
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuToggle}
            className="lg:hidden"
            iconName={isMenuOpen ? 'X' : 'Menu'}
          />
        </div>

        {/* Right Section - Store Selector, Dark Mode Toggle & Notifications */}
        <div className="flex items-center space-x-4">
          {/* Store Context Selector */}
          <div className="hidden sm:block min-w-[180px]">
            <Select
              options={storeOptions}
              value={currentStore}
              onChange={setCurrentStore}
              placeholder="Seleccionar tienda"
              className="border-0 bg-muted/50"
            />
          </div>

          {/* Mobile Store Indicator */}
          <div className="sm:hidden flex items-center space-x-2 px-3 py-1 bg-muted/50 rounded-md">
            <Icon name="Store" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium">
              {storeOptions?.find(store => store?.value === currentStore)?.label?.split(' ')?.[1] || 'TC'}
            </span>
          </div>

          {/* Dark Mode Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="transition-colors duration-200"
            title={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            <Icon 
              name={isDarkMode ? 'Sun' : 'Moon'} 
              size={20} 
              className="transition-transform duration-200 hover:scale-110" 
            />
          </Button>

          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-error text-error-foreground text-xs font-medium rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-modal z-50">
                <div className="p-4 border-b border-border">
                  <h3 className="font-medium text-popover-foreground">Notificaciones</h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications?.length > 0 ? (
                    notifications?.map((notification) => (
                      <div key={notification?.id} className="p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors duration-200">
                        <div className="flex items-start space-x-3">
                          <Icon 
                            name={getNotificationIcon(notification?.type)} 
                            size={16} 
                            className={getNotificationColor(notification?.type)}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-popover-foreground">{notification?.message}</p>
                            <p className="text-xs text-muted-foreground mt-1">{notification?.time}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-muted-foreground">
                      <Icon name="Bell" size={24} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No hay notificaciones</p>
                    </div>
                  )}
                </div>
                <div className="p-3 border-t border-border">
                  <Button variant="ghost" size="sm" fullWidth>
                    Ver todas las notificaciones
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-2">
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium text-foreground">María González</p>
              <p className="text-xs text-muted-foreground">Propietaria</p>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                MG
              </div>
            </Button>
          </div>
        </div>
      </div>
      {/* Click outside to close notifications */}
      {showNotifications && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowNotifications(false)}
        />
      )}
    </header>
  );
};

export default Header;