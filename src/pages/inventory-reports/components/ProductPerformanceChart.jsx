import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ProductPerformanceChart = () => {
  const [viewType, setViewType] = useState('top-products');
  const [chartType, setChartType] = useState('bar');

  const viewTypeOptions = [
    { value: 'top-products', label: 'Productos Más Vendidos' },
    { value: 'category-performance', label: 'Rendimiento por Categoría' },
    { value: 'profit-margin', label: 'Margen de Ganancia' }
  ];

  const topProductsData = [
    { name: 'Coca Cola 500ml', sales: 2450, units: 245, profit: 735, category: 'Bebidas' },
    { name: 'Pan Bimbo Blanco', sales: 1890, units: 189, profit: 567, category: 'Panadería' },
    { name: 'Leche Lala 1L', sales: 1650, units: 165, profit: 495, category: 'Lácteos' },
    { name: 'Sabritas Original', sales: 1420, units: 142, profit: 426, category: 'Snacks' },
    { name: 'Agua Bonafont 1L', sales: 1280, units: 128, profit: 256, category: 'Bebidas' },
    { name: 'Yogurt Danone', sales: 1150, units: 115, profit: 345, category: 'Lácteos' },
    { name: 'Detergente Ace', sales: 980, units: 98, profit: 294, category: 'Limpieza' },
    { name: 'Galletas Oreo', sales: 850, units: 85, profit: 255, category: 'Dulces' }
  ];

  const categoryData = [
    { name: 'Bebidas', sales: 8450, percentage: 28.5, color: '#2563EB' },
    { name: 'Snacks', sales: 6230, percentage: 21.0, color: '#059669' },
    { name: 'Lácteos', sales: 4890, percentage: 16.5, color: '#D97706' },
    { name: 'Panadería', sales: 3650, percentage: 12.3, color: '#DC2626' },
    { name: 'Limpieza', sales: 2890, percentage: 9.7, color: '#7C3AED' },
    { name: 'Higiene', sales: 2150, percentage: 7.2, color: '#059669' },
    { name: 'Dulces', sales: 1480, percentage: 5.0, color: '#F59E0B' }
  ];

  const profitMarginData = [
    { name: 'Detergente Ace', margin: 35.2, sales: 980, category: 'Limpieza' },
    { name: 'Galletas Oreo', margin: 32.8, sales: 850, category: 'Dulces' },
    { name: 'Yogurt Danone', margin: 31.5, sales: 1150, category: 'Lácteos' },
    { name: 'Sabritas Original', margin: 30.0, sales: 1420, category: 'Snacks' },
    { name: 'Pan Bimbo Blanco', margin: 28.5, sales: 1890, category: 'Panadería' },
    { name: 'Coca Cola 500ml', margin: 25.2, sales: 2450, category: 'Bebidas' },
    { name: 'Leche Lala 1L', margin: 22.8, sales: 1650, category: 'Lácteos' },
    { name: 'Agua Bonafont 1L', margin: 18.5, sales: 1280, category: 'Bebidas' }
  ];

  const getCurrentData = () => {
    switch (viewType) {
      case 'top-products': return topProductsData;
      case 'category-performance': return categoryData;
      case 'profit-margin': return profitMarginData;
      default: return topProductsData;
    }
  };

  const getDataKey = () => {
    switch (viewType) {
      case 'top-products': return 'sales';
      case 'category-performance': return 'sales';
      case 'profit-margin': return 'margin';
      default: return 'sales';
    }
  };

  const formatTooltipValue = (value, name) => {
    if (viewType === 'profit-margin' && name === 'margin') {
      return [`${value}%`, 'Margen'];
    }
    if (name === 'sales') return [`$${value?.toLocaleString()}`, 'Ventas'];
    if (name === 'percentage') return [`${value}%`, 'Porcentaje'];
    return [value, name];
  };

  const formatYAxisValue = (value) => {
    if (viewType === 'profit-margin') return `${value}%`;
    if (viewType === 'category-performance') return `$${value}`;
    return `$${value}`;
  };

  const renderBarChart = () => (
    <BarChart
      data={getCurrentData()}
      margin={{ top: 5, right: 30, left: 20, bottom: 60 }}
    >
      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
      <XAxis 
        dataKey="name" 
        stroke="#64748B"
        fontSize={12}
        tickLine={false}
        angle={-45}
        textAnchor="end"
        height={80}
      />
      <YAxis 
        stroke="#64748B"
        fontSize={12}
        tickLine={false}
        tickFormatter={formatYAxisValue}
      />
      <Tooltip
        contentStyle={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '8px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}
        formatter={formatTooltipValue}
        labelStyle={{ color: '#1E293B' }}
      />
      <Bar 
        dataKey={getDataKey()} 
        fill="#2563EB"
        radius={[4, 4, 0, 0]}
      />
    </BarChart>
  );

  const renderPieChart = () => (
    <PieChart>
      <Pie
        data={categoryData}
        cx="50%"
        cy="50%"
        labelLine={false}
        label={({ name, percentage }) => `${name} ${percentage}%`}
        outerRadius={120}
        fill="#8884d8"
        dataKey="sales"
      >
        {categoryData?.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry?.color} />
        ))}
      </Pie>
      <Tooltip
        contentStyle={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '8px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}
        formatter={(value) => [`$${value?.toLocaleString()}`, 'Ventas']}
      />
    </PieChart>
  );

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Rendimiento de Productos</h3>
          <p className="text-sm text-muted-foreground">
            Análisis detallado de productos y categorías
          </p>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <Select
            options={viewTypeOptions}
            value={viewType}
            onChange={setViewType}
            className="w-full sm:w-56"
          />
          
          {viewType === 'category-performance' && (
            <div className="flex space-x-2">
              <Button
                variant={chartType === 'bar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('bar')}
                iconName="BarChart3"
              >
                Barras
              </Button>
              <Button
                variant={chartType === 'pie' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('pie')}
                iconName="PieChart"
              >
                Circular
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-96">
        <ResponsiveContainer width="100%" height="100%">
          {viewType === 'category-performance' && chartType === 'pie' 
            ? renderPieChart() 
            : renderBarChart()
          }
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="text-sm font-semibold text-foreground mb-4">Insights Clave</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {viewType === 'top-products' && (
            <>
              <div className="flex items-center space-x-3 p-3 bg-success/5 rounded-lg">
                <Icon name="TrendingUp" size={20} className="text-success" />
                <div>
                  <div className="text-sm font-medium text-foreground">Producto Estrella</div>
                  <div className="text-xs text-muted-foreground">Coca Cola 500ml lidera ventas</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-warning/5 rounded-lg">
                <Icon name="AlertCircle" size={20} className="text-warning" />
                <div>
                  <div className="text-sm font-medium text-foreground">Oportunidad</div>
                  <div className="text-xs text-muted-foreground">Aumentar stock de top 3 productos</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-primary/5 rounded-lg">
                <Icon name="Target" size={20} className="text-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground">Meta</div>
                  <div className="text-xs text-muted-foreground">Top 5 representan 65% de ventas</div>
                </div>
              </div>
            </>
          )}

          {viewType === 'category-performance' && (
            <>
              <div className="flex items-center space-x-3 p-3 bg-success/5 rounded-lg">
                <Icon name="Award" size={20} className="text-success" />
                <div>
                  <div className="text-sm font-medium text-foreground">Categoría Líder</div>
                  <div className="text-xs text-muted-foreground">Bebidas: 28.5% del total</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-primary/5 rounded-lg">
                <Icon name="BarChart3" size={20} className="text-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground">Diversificación</div>
                  <div className="text-xs text-muted-foreground">7 categorías activas</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-warning/5 rounded-lg">
                <Icon name="TrendingUp" size={20} className="text-warning" />
                <div>
                  <div className="text-sm font-medium text-foreground">Crecimiento</div>
                  <div className="text-xs text-muted-foreground">Snacks en segundo lugar</div>
                </div>
              </div>
            </>
          )}

          {viewType === 'profit-margin' && (
            <>
              <div className="flex items-center space-x-3 p-3 bg-success/5 rounded-lg">
                <Icon name="DollarSign" size={20} className="text-success" />
                <div>
                  <div className="text-sm font-medium text-foreground">Mayor Margen</div>
                  <div className="text-xs text-muted-foreground">Detergente Ace: 35.2%</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-primary/5 rounded-lg">
                <Icon name="Calculator" size={20} className="text-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground">Margen Promedio</div>
                  <div className="text-xs text-muted-foreground">28.1% en productos top</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-warning/5 rounded-lg">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
                <div>
                  <div className="text-sm font-medium text-foreground">Optimizar</div>
                  <div className="text-xs text-muted-foreground">Revisar precios de bebidas</div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPerformanceChart;