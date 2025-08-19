import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = () => {
  const [filter, setFilter] = useState('all');

  const activities = [
    {
      id: 1,
      type: 'sale',
      title: 'Venta registrada',
      description: 'Coca Cola 500ml x3, Papas Lays x2',
      amount: '€12.50',
      store: 'Tienda Centro',
      user: 'Ana García',
      timestamp: new Date(Date.now() - 300000), // 5 min ago
      icon: 'ShoppingCart',
      color: 'success'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Stock bajo',
      description: 'Leche Entera 1L - Solo quedan 3 unidades',
      store: 'Tienda Norte',
      user: 'Sistema',
      timestamp: new Date(Date.now() - 900000), // 15 min ago
      icon: 'AlertTriangle',
      color: 'warning'
    },
    {
      id: 3,
      type: 'user',
      title: 'Nuevo ayudante',
      description: 'Carlos Ruiz se unió como ayudante',
      store: 'Tienda Sur',
      user: 'María González',
      timestamp: new Date(Date.now() - 1800000), // 30 min ago
      icon: 'UserPlus',
      color: 'primary'
    },
    {
      id: 4,
      type: 'sale',
      title: 'Venta registrada',
      description: 'Pan integral x2, Jamón York 200g',
      amount: '€8.75',
      store: 'Tienda Centro',
      user: 'Luis Martín',
      timestamp: new Date(Date.now() - 2700000), // 45 min ago
      icon: 'ShoppingCart',
      color: 'success'
    },
    {
      id: 5,
      type: 'inventory',
      title: 'Inventario actualizado',
      description: 'Se agregaron 50 productos nuevos al catálogo',
      store: 'Todas las tiendas',
      user: 'María González',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      icon: 'Package',
      color: 'accent'
    },
    {
      id: 6,
      type: 'alert',
      title: 'Error de sincronización',
      description: 'Problema temporal con la conexión',
      store: 'Tienda Norte',
      user: 'Sistema',
      timestamp: new Date(Date.now() - 5400000), // 1.5 hours ago
      icon: 'AlertCircle',
      color: 'error'
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'Todas', icon: 'Activity' },
    { value: 'sale', label: 'Ventas', icon: 'ShoppingCart' },
    { value: 'alert', label: 'Alertas', icon: 'AlertTriangle' },
    { value: 'user', label: 'Usuarios', icon: 'Users' },
    { value: 'inventory', label: 'Inventario', icon: 'Package' }
  ];

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities?.filter(activity => activity?.type === filter);

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) {
      return `hace ${minutes} min`;
    } else {
      return `hace ${hours}h`;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Actividad Reciente</h2>
          <p className="text-sm text-muted-foreground">Últimas actualizaciones de todas las tiendas</p>
        </div>
        <Button variant="ghost" size="icon">
          <Icon name="RefreshCw" size={16} />
        </Button>
      </div>
      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-4 bg-muted rounded-lg p-1">
        {filterOptions?.map((option) => (
          <button
            key={option?.value}
            onClick={() => setFilter(option?.value)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-xs font-medium transition-colors duration-200 ${
              filter === option?.value
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={option?.icon} size={14} />
            <span>{option?.label}</span>
          </button>
        ))}
      </div>
      {/* Activity List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredActivities?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200">
            {/* Icon */}
            <div className={`w-8 h-8 rounded-lg bg-${activity?.color}/10 flex items-center justify-center flex-shrink-0`}>
              <Icon name={activity?.icon} size={16} className={`text-${activity?.color}`} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-medium text-foreground">{activity?.title}</h3>
                {activity?.amount && (
                  <span className="text-sm font-semibold text-success">{activity?.amount}</span>
                )}
              </div>
              
              <p className="text-sm text-muted-foreground mb-2">{activity?.description}</p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="Store" size={12} />
                    <span>{activity?.store}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="User" size={12} />
                    <span>{activity?.user}</span>
                  </div>
                </div>
                <span>{getTimeAgo(activity?.timestamp)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Load More */}
      <div className="mt-4 pt-4 border-t border-border">
        <Button variant="ghost" size="sm" fullWidth>
          <Icon name="ChevronDown" size={16} className="mr-2" />
          Cargar más actividades
        </Button>
      </div>
    </div>
  );
};

export default ActivityFeed;