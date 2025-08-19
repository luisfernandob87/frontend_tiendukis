import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ReportsTab = ({ storeId }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [selectedReport, setSelectedReport] = useState('sales');

  const periodOptions = [
    { value: 'week', label: 'Última Semana' },
    { value: 'month', label: 'Último Mes' },
    { value: 'quarter', label: 'Último Trimestre' },
    { value: 'year', label: 'Último Año' }
  ];

  const reportOptions = [
    { value: 'sales', label: 'Ventas' },
    { value: 'inventory', label: 'Inventario' },
    { value: 'users', label: 'Actividad de Usuarios' },
    { value: 'products', label: 'Productos Más Vendidos' }
  ];

  // Mock data for charts
  const salesData = [
    { name: 'Lun', ventas: 1200, productos: 45 },
    { name: 'Mar', ventas: 1900, productos: 67 },
    { name: 'Mié', ventas: 800, productos: 32 },
    { name: 'Jue', ventas: 2400, productos: 89 },
    { name: 'Vie', ventas: 2200, productos: 78 },
    { name: 'Sáb', ventas: 3200, productos: 112 },
    { name: 'Dom', ventas: 1800, productos: 56 }
  ];

  const inventoryData = [
    { name: 'Stock Alto', value: 65, color: '#059669' },
    { name: 'Stock Medio', value: 25, color: '#D97706' },
    { name: 'Stock Bajo', value: 8, color: '#DC2626' },
    { name: 'Sin Stock', value: 2, color: '#6B7280' }
  ];

  const topProductsData = [
    { name: 'Coca Cola 600ml', ventas: 145, ingresos: 2175 },
    { name: 'Pan Bimbo', ventas: 89, ingresos: 890 },
    { name: 'Leche Lala 1L', ventas: 67, ingresos: 1340 },
    { name: 'Sabritas Original', ventas: 56, ingresos: 672 },
    { name: 'Agua Bonafont', ventas: 45, ingresos: 450 }
  ];

  const userActivityData = [
    { name: 'Carlos Mendoza', transacciones: 45, ultimaActividad: '2025-01-17 16:30' },
    { name: 'Ana García', transacciones: 23, ultimaActividad: '2025-01-15 14:20' },
    { name: 'Luis Rodríguez', transacciones: 67, ultimaActividad: '2025-01-17 15:45' }
  ];

  const summaryStats = {
    totalSales: 12500,
    totalTransactions: 479,
    averageTicket: 26.1,
    topSellingProduct: 'Coca Cola 600ml',
    lowStockItems: 8,
    activeUsers: 3
  };

  const handleExportReport = () => {
    // Simulate export functionality
    const reportData = {
      period: selectedPeriod,
      type: selectedReport,
      generatedAt: new Date()?.toISOString(),
      data: selectedReport === 'sales' ? salesData : 
            selectedReport === 'inventory' ? inventoryData :
            selectedReport === 'products' ? topProductsData : userActivityData
    };
    
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `reporte-${selectedReport}-${selectedPeriod}-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    link?.click();
    URL.revokeObjectURL(url);
  };

  const renderChart = () => {
    switch (selectedReport) {
      case 'sales':
        return (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="ventas" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      
      case 'inventory':
        return (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={inventoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {inventoryData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        );
      
      case 'products':
        return (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProductsData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" stroke="#64748B" />
                <YAxis dataKey="name" type="category" stroke="#64748B" width={120} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="ventas" fill="#F59E0B" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      
      default:
        return (
          <div className="h-80 flex items-center justify-center">
            <div className="text-center">
              <Icon name="BarChart3" size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Selecciona un tipo de reporte para ver los datos</p>
            </div>
          </div>
        );
    }
  };

  const renderTable = () => {
    if (selectedReport === 'users') {
      return (
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/30 border-b border-border">
                <tr>
                  <th className="text-left p-4 font-medium text-foreground">Usuario</th>
                  <th className="text-left p-4 font-medium text-foreground">Transacciones</th>
                  <th className="text-left p-4 font-medium text-foreground">Última Actividad</th>
                </tr>
              </thead>
              <tbody>
                {userActivityData?.map((user, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="p-4 font-medium text-foreground">{user?.name}</td>
                    <td className="p-4 text-foreground">{user?.transacciones}</td>
                    <td className="p-4 text-muted-foreground">{user?.ultimaActividad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Reportes y Análisis</h3>
          <p className="text-sm text-muted-foreground">
            Visualiza el rendimiento y estadísticas de tu tienda
          </p>
        </div>
        
        <Button
          variant="outline"
          onClick={handleExportReport}
          iconName="Download"
          iconPosition="left"
        >
          Exportar Reporte
        </Button>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="w-full sm:w-48">
          <Select
            label="Período"
            options={periodOptions}
            value={selectedPeriod}
            onChange={setSelectedPeriod}
          />
        </div>
        
        <div className="w-full sm:w-48">
          <Select
            label="Tipo de Reporte"
            options={reportOptions}
            value={selectedReport}
            onChange={setSelectedReport}
          />
        </div>
      </div>
      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Ventas Totales</p>
              <p className="text-2xl font-bold text-foreground">${summaryStats?.totalSales?.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="DollarSign" size={24} className="text-success" />
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Transacciones</p>
              <p className="text-2xl font-bold text-foreground">{summaryStats?.totalTransactions}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="ShoppingCart" size={24} className="text-primary" />
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Ticket Promedio</p>
              <p className="text-2xl font-bold text-foreground">${summaryStats?.averageTicket}</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={24} className="text-accent" />
            </div>
          </div>
        </div>
      </div>
      {/* Chart */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h4 className="text-lg font-semibold text-foreground mb-4">
          {reportOptions?.find(r => r?.value === selectedReport)?.label} - {periodOptions?.find(p => p?.value === selectedPeriod)?.label}
        </h4>
        {renderChart()}
      </div>
      {/* Table for user activity */}
      {selectedReport === 'users' && (
        <div>
          <h4 className="text-lg font-semibold text-foreground mb-4">Actividad de Usuarios</h4>
          {renderTable()}
        </div>
      )}
      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg border border-border p-6">
          <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <Icon name="TrendingUp" size={20} className="mr-2 text-success" />
            Tendencias Positivas
          </h4>
          <ul className="space-y-2">
            <li className="flex items-center text-sm text-foreground">
              <Icon name="ArrowUp" size={16} className="mr-2 text-success" />
              Ventas aumentaron 15% esta semana
            </li>
            <li className="flex items-center text-sm text-foreground">
              <Icon name="ArrowUp" size={16} className="mr-2 text-success" />
              Ticket promedio subió $3.20
            </li>
            <li className="flex items-center text-sm text-foreground">
              <Icon name="ArrowUp" size={16} className="mr-2 text-success" />
              Productos más vendidos en stock
            </li>
          </ul>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-6">
          <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <Icon name="AlertTriangle" size={20} className="mr-2 text-warning" />
            Áreas de Atención
          </h4>
          <ul className="space-y-2">
            <li className="flex items-center text-sm text-foreground">
              <Icon name="AlertCircle" size={16} className="mr-2 text-warning" />
              {summaryStats?.lowStockItems} productos con stock bajo
            </li>
            <li className="flex items-center text-sm text-foreground">
              <Icon name="Clock" size={16} className="mr-2 text-warning" />
              Ana García inactiva por 2 días
            </li>
            <li className="flex items-center text-sm text-foreground">
              <Icon name="TrendingDown" size={16} className="mr-2 text-warning" />
              Ventas de domingo por debajo del promedio
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReportsTab;