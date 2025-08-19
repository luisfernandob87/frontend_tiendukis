import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const SalesChart = ({ dateRange = 'last-30-days' }) => {
  const [chartType, setChartType] = useState('line');
  const [dataView, setDataView] = useState('sales');

  const chartTypeOptions = [
    { value: 'line', label: 'Línea' },
    { value: 'bar', label: 'Barras' }
  ];

  const dataViewOptions = [
    { value: 'sales', label: 'Ventas ($)' },
    { value: 'units', label: 'Unidades Vendidas' },
    { value: 'transactions', label: 'Transacciones' }
  ];

  // Mock data for different date ranges
  const generateMockData = () => {
    const baseData = [
      { date: '01/08', sales: 1250, units: 85, transactions: 42, day: 'Lun' },
      { date: '02/08', sales: 1180, units: 78, transactions: 38, day: 'Mar' },
      { date: '03/08', sales: 1420, units: 95, transactions: 48, day: 'Mié' },
      { date: '04/08', sales: 1680, units: 112, transactions: 56, day: 'Jue' },
      { date: '05/08', sales: 1890, units: 125, transactions: 62, day: 'Vie' },
      { date: '06/08', sales: 2150, units: 142, transactions: 71, day: 'Sáb' },
      { date: '07/08', sales: 1950, units: 128, transactions: 64, day: 'Dom' },
      { date: '08/08', sales: 1320, units: 88, transactions: 44, day: 'Lun' },
      { date: '09/08', sales: 1240, units: 82, transactions: 41, day: 'Mar' },
      { date: '10/08', sales: 1560, units: 104, transactions: 52, day: 'Mié' },
      { date: '11/08', sales: 1720, units: 115, transactions: 57, day: 'Jue' },
      { date: '12/08', sales: 1980, units: 132, transactions: 66, day: 'Vie' },
      { date: '13/08', sales: 2280, units: 152, transactions: 76, day: 'Sáb' },
      { date: '14/08', sales: 2050, units: 136, transactions: 68, day: 'Dom' },
      { date: '15/08', sales: 1450, units: 97, transactions: 48, day: 'Lun' },
      { date: '16/08', sales: 1380, units: 92, transactions: 46, day: 'Mar' },
      { date: '17/08', sales: 1620, units: 108, transactions: 54, day: 'Mié' }
    ];

    return baseData?.slice(-14); // Last 14 days for better visualization
  };

  const data = generateMockData();

  const formatTooltipValue = (value, name) => {
    if (name === 'sales') return [`$${value?.toLocaleString()}`, 'Ventas'];
    if (name === 'units') return [`${value} unidades`, 'Productos'];
    if (name === 'transactions') return [`${value} transacciones`, 'Transacciones'];
    return [value, name];
  };

  const formatYAxisValue = (value) => {
    if (dataView === 'sales') return `$${value}`;
    return value;
  };

  const getDataKey = () => {
    return dataView;
  };

  const getChartColor = () => {
    switch (dataView) {
      case 'sales': return '#2563EB';
      case 'units': return '#059669';
      case 'transactions': return '#D97706';
      default: return '#2563EB';
    }
  };

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 5, right: 30, left: 20, bottom: 5 }
    };

    if (chartType === 'line') {
      return (
        <LineChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis 
            dataKey="date" 
            stroke="#64748B"
            fontSize={12}
            tickLine={false}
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
          <Line
            type="monotone"
            dataKey={getDataKey()}
            stroke={getChartColor()}
            strokeWidth={3}
            dot={{ fill: getChartColor(), strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: getChartColor(), strokeWidth: 2 }}
          />
        </LineChart>
      );
    }

    return (
      <BarChart {...commonProps}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis 
          dataKey="date" 
          stroke="#64748B"
          fontSize={12}
          tickLine={false}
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
          fill={getChartColor()}
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Tendencias de Ventas</h3>
          <p className="text-sm text-muted-foreground">
            Análisis de rendimiento en los últimos 14 días
          </p>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <Select
            options={dataViewOptions}
            value={dataView}
            onChange={setDataView}
            className="w-full sm:w-48"
          />
          
          <div className="flex space-x-2">
            <Button
              variant={chartType === 'line' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartType('line')}
              iconName="TrendingUp"
            >
              Línea
            </Button>
            <Button
              variant={chartType === 'bar' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartType('bar')}
              iconName="BarChart3"
            >
              Barras
            </Button>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">
            {dataView === 'sales' ? '$24,890' : dataView === 'units' ? '1,654' : '827'}
          </div>
          <div className="text-sm text-muted-foreground">Total del Período</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">
            {dataView === 'sales' ? '$1,778' : dataView === 'units' ? '118' : '59'}
          </div>
          <div className="text-sm text-muted-foreground">Promedio Diario</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-success">
            {dataView === 'sales' ? '$2,280' : dataView === 'units' ? '152' : '76'}
          </div>
          <div className="text-sm text-muted-foreground">Día Máximo</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-error">
            {dataView === 'sales' ? '$1,180' : dataView === 'units' ? '78' : '38'}
          </div>
          <div className="text-sm text-muted-foreground">Día Mínimo</div>
        </div>
      </div>
    </div>
  );
};

export default SalesChart;