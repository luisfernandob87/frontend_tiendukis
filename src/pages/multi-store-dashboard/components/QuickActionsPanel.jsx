import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActionsPanel = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'add-store',
      title: 'Nueva Tienda',
      description: 'Agregar una nueva ubicación',
      icon: 'Plus',
      color: 'primary',
      action: () => navigate('/store-management')
    },
    {
      id: 'invite-helper',
      title: 'Invitar Ayudante',
      description: 'Agregar nuevo empleado',
      icon: 'UserPlus',
      color: 'accent',
      action: () => navigate('/store-management')
    },
    {
      id: 'view-reports',
      title: 'Ver Reportes',
      description: 'Análisis detallado',
      icon: 'FileBarChart',
      color: 'success',
      action: () => navigate('/inventory-reports')
    },
    {
      id: 'product-catalog',
      title: 'Catálogo',
      description: 'Gestionar productos',
      icon: 'Package',
      color: 'warning',
      action: () => navigate('/product-catalog')
    }
  ];

  const recentShortcuts = [
    {
      id: 'sales-today',
      title: 'Ventas de Hoy',
      value: '€1,247',
      icon: 'TrendingUp',
      action: () => navigate('/sales-registration')
    },
    {
      id: 'low-stock',
      title: 'Stock Bajo',
      value: '12 productos',
      icon: 'AlertTriangle',
      action: () => navigate('/inventory-reports')
    },
    {
      id: 'active-helpers',
      title: 'Ayudantes Activos',
      value: '8 conectados',
      icon: 'Users',
      action: () => navigate('/store-management')
    }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Acciones Rápidas</h2>
          <Icon name="Zap" size={20} className="text-accent" />
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {quickActions?.map((action) => (
            <button
              key={action?.id}
              onClick={action?.action}
              className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-all duration-200 hover:scale-[1.02] text-left"
            >
              <div className={`w-10 h-10 rounded-lg bg-${action?.color}/10 flex items-center justify-center`}>
                <Icon name={action?.icon} size={20} className={`text-${action?.color}`} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-foreground">{action?.title}</h3>
                <p className="text-xs text-muted-foreground">{action?.description}</p>
              </div>
              <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
      {/* Recent Shortcuts */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Accesos Directos</h2>
          <Icon name="Bookmark" size={20} className="text-muted-foreground" />
        </div>
        
        <div className="space-y-3">
          {recentShortcuts?.map((shortcut) => (
            <button
              key={shortcut?.id}
              onClick={shortcut?.action}
              className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200 text-left"
            >
              <div className="flex items-center space-x-3">
                <Icon name={shortcut?.icon} size={16} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{shortcut?.title}</span>
              </div>
              <span className="text-sm text-muted-foreground">{shortcut?.value}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActionsPanel;