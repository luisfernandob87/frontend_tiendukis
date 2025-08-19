import React from 'react';
import Icon from '../../../components/AppIcon';

const KPICards = ({ dateRange = 'last-30-days' }) => {
  const kpiData = [
    {
      id: 'total-sales',
      title: 'Ventas Totales',
      value: '$45,280.50',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'DollarSign',
      description: 'vs período anterior',
      trend: [65, 78, 82, 95, 88, 92, 105]
    },
    {
      id: 'products-sold',
      title: 'Productos Vendidos',
      value: '2,847',
      change: '+8.3%',
      changeType: 'positive',
      icon: 'Package',
      description: 'unidades vendidas',
      trend: [45, 52, 48, 61, 55, 67, 72]
    },
    {
      id: 'avg-transaction',
      title: 'Ticket Promedio',
      value: '$15.90',
      change: '+3.2%',
      changeType: 'positive',
      icon: 'Receipt',
      description: 'por transacción',
      trend: [12, 15, 14, 16, 15, 17, 16]
    },
    {
      id: 'inventory-turnover',
      title: 'Rotación de Inventario',
      value: '4.2x',
      change: '-2.1%',
      changeType: 'negative',
      icon: 'RotateCw',
      description: 'veces por período',
      trend: [4.8, 4.6, 4.4, 4.3, 4.1, 4.0, 4.2]
    },
    {
      id: 'profit-margin',
      title: 'Margen de Ganancia',
      value: '28.5%',
      change: '+1.8%',
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'margen promedio',
      trend: [26, 27, 28, 27, 29, 28, 29]
    },
    {
      id: 'low-stock-items',
      title: 'Productos Stock Bajo',
      value: '23',
      change: '+5',
      changeType: 'warning',
      icon: 'AlertTriangle',
      description: 'requieren reposición',
      trend: [18, 20, 19, 22, 21, 18, 23]
    }
  ];

  const getChangeColor = (type) => {
    switch (type) {
      case 'positive': return 'text-success';
      case 'negative': return 'text-error';
      case 'warning': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getChangeIcon = (type) => {
    switch (type) {
      case 'positive': return 'TrendingUp';
      case 'negative': return 'TrendingDown';
      case 'warning': return 'AlertCircle';
      default: return 'Minus';
    }
  };

  const renderMiniChart = (trend, type) => {
    const max = Math.max(...trend);
    const min = Math.min(...trend);
    const range = max - min || 1;
    
    return (
      <div className="flex items-end space-x-0.5 h-8">
        {trend?.map((value, index) => {
          const height = ((value - min) / range) * 100;
          return (
            <div
              key={index}
              className={`w-1 rounded-sm ${
                type === 'positive' ? 'bg-success/60' :
                type === 'negative' ? 'bg-error/60' :
                type === 'warning'? 'bg-warning/60' : 'bg-primary/60'
              }`}
              style={{ height: `${Math.max(height, 10)}%` }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {kpiData?.map((kpi) => (
        <div
          key={kpi?.id}
          className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                kpi?.changeType === 'positive' ? 'bg-success/10' :
                kpi?.changeType === 'negative' ? 'bg-error/10' :
                kpi?.changeType === 'warning'? 'bg-warning/10' : 'bg-primary/10'
              }`}>
                <Icon 
                  name={kpi?.icon} 
                  size={20} 
                  className={
                    kpi?.changeType === 'positive' ? 'text-success' :
                    kpi?.changeType === 'negative' ? 'text-error' :
                    kpi?.changeType === 'warning'? 'text-warning' : 'text-primary'
                  }
                />
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">
                  {kpi?.title}
                </h3>
              </div>
            </div>
            
            <div className="text-right">
              {renderMiniChart(kpi?.trend, kpi?.changeType)}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-foreground">
                {kpi?.value}
              </span>
              
              <div className={`flex items-center space-x-1 ${getChangeColor(kpi?.changeType)}`}>
                <Icon name={getChangeIcon(kpi?.changeType)} size={14} />
                <span className="text-sm font-medium">{kpi?.change}</span>
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground">
              {kpi?.description}
            </p>
          </div>

          {/* Additional context for specific KPIs */}
          {kpi?.id === 'low-stock-items' && (
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Crítico (&lt;5 unidades)</span>
                <span className="font-medium text-error">8 productos</span>
              </div>
            </div>
          )}

          {kpi?.id === 'total-sales' && (
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Objetivo mensual</span>
                <span className="font-medium text-success">78% completado</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default KPICards;