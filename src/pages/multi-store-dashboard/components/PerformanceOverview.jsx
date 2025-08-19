import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PerformanceOverview = () => {
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const performanceData = {
    revenue: [
      { name: 'Tienda Centro', value: 45, amount: 2250, color: 'hsl(var(--primary))' },
      { name: 'Tienda Norte', value: 30, amount: 1500, color: 'hsl(var(--accent))' },
      { name: 'Tienda Sur', value: 25, amount: 1250, color: 'hsl(var(--success))' }
    ],
    products: [
      { name: 'Bebidas', value: 35, amount: 175, color: 'hsl(var(--primary))' },
      { name: 'Alimentación', value: 40, amount: 200, color: 'hsl(var(--accent))' },
      { name: 'Limpieza', value: 15, amount: 75, color: 'hsl(var(--success))' },
      { name: 'Otros', value: 10, amount: 50, color: 'hsl(var(--warning))' }
    ],
    helpers: [
      { name: 'Activos', value: 75, amount: 6, color: 'hsl(var(--success))' },
      { name: 'Inactivos', value: 25, amount: 2, color: 'hsl(var(--muted-foreground))' }
    ]
  };

  const metrics = [
    { 
      key: 'revenue', 
      label: 'Ingresos por Tienda', 
      icon: 'Euro',
      total: '€5,000',
      subtitle: 'Total mensual'
    },
    { 
      key: 'products', 
      label: 'Ventas por Categoría', 
      icon: 'Package',
      total: '500 productos',
      subtitle: 'Vendidos hoy'
    },
    { 
      key: 'helpers', 
      label: 'Estado de Ayudantes', 
      icon: 'Users',
      total: '8 ayudantes',
      subtitle: 'Total registrados'
    }
  ];

  const currentData = performanceData?.[selectedMetric];
  const currentMetric = metrics?.find(m => m?.key === selectedMetric);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-modal">
          <p className="text-sm font-medium text-popover-foreground">{data?.name}</p>
          <p className="text-sm text-muted-foreground">
            {selectedMetric === 'revenue' ? `€${data?.amount}` : 
             selectedMetric === 'products' ? `${data?.amount} productos` :
             `${data?.amount} personas`}
          </p>
          <p className="text-sm text-muted-foreground">{data?.value}% del total</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Resumen de Rendimiento</h2>
          <p className="text-sm text-muted-foreground">Distribución y análisis comparativo</p>
        </div>
        <Button variant="outline" size="sm" iconName="Download">
          Exportar
        </Button>
      </div>
      {/* Metric Selector */}
      <div className="flex space-x-2 mb-6">
        {metrics?.map((metric) => (
          <button
            key={metric?.key}
            onClick={() => setSelectedMetric(metric?.key)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all duration-200 ${
              selectedMetric === metric?.key
                ? 'border-primary bg-primary/5 text-primary' :'border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground'
            }`}
          >
            <Icon name={metric?.icon} size={16} />
            <span className="text-sm font-medium">{metric?.label}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart */}
        <div className="flex flex-col items-center">
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={currentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {currentData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Center Label */}
          <div className="text-center -mt-32 pointer-events-none">
            <p className="text-2xl font-bold text-foreground">{currentMetric?.total}</p>
            <p className="text-sm text-muted-foreground">{currentMetric?.subtitle}</p>
          </div>
        </div>

        {/* Legend & Details */}
        <div className="space-y-4">
          <div className="space-y-3">
            {currentData?.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: item?.color }}
                  ></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item?.name}</p>
                    <p className="text-xs text-muted-foreground">{item?.value}% del total</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">
                    {selectedMetric === 'revenue' ? `€${item?.amount}` : 
                     selectedMetric === 'products' ? `${item?.amount}` :
                     `${item?.amount}`}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Stats */}
          <div className="pt-4 border-t border-border">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-success/5 rounded-lg">
                <Icon name="TrendingUp" size={20} className="text-success mx-auto mb-1" />
                <p className="text-sm font-semibold text-foreground">+12.5%</p>
                <p className="text-xs text-muted-foreground">vs. mes anterior</p>
              </div>
              <div className="text-center p-3 bg-primary/5 rounded-lg">
                <Icon name="Target" size={20} className="text-primary mx-auto mb-1" />
                <p className="text-sm font-semibold text-foreground">85%</p>
                <p className="text-xs text-muted-foreground">Objetivo mensual</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceOverview;