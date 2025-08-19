import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ReportFilters = ({ onFiltersChange, isCollapsed, onToggleCollapse }) => {
  const [filters, setFilters] = useState({
    dateRange: 'last-30-days',
    startDate: '',
    endDate: '',
    categories: [],
    suppliers: [],
    stores: [],
    reportType: 'sales-overview',
    includeOutOfStock: false,
    includeLowStock: true
  });

  const dateRangeOptions = [
    { value: 'today', label: 'Hoy' },
    { value: 'yesterday', label: 'Ayer' },
    { value: 'last-7-days', label: 'Últimos 7 días' },
    { value: 'last-30-days', label: 'Últimos 30 días' },
    { value: 'this-month', label: 'Este mes' },
    { value: 'last-month', label: 'Mes anterior' },
    { value: 'this-year', label: 'Este año' },
    { value: 'custom', label: 'Rango personalizado' }
  ];

  const categoryOptions = [
    { value: 'bebidas', label: 'Bebidas' },
    { value: 'snacks', label: 'Snacks' },
    { value: 'lacteos', label: 'Lácteos' },
    { value: 'panaderia', label: 'Panadería' },
    { value: 'limpieza', label: 'Limpieza' },
    { value: 'higiene', label: 'Higiene Personal' },
    { value: 'dulces', label: 'Dulces y Golosinas' },
    { value: 'conservas', label: 'Conservas' }
  ];

  const supplierOptions = [
    { value: 'coca-cola', label: 'Coca-Cola' },
    { value: 'bimbo', label: 'Grupo Bimbo' },
    { value: 'lala', label: 'Grupo Lala' },
    { value: 'sabritas', label: 'Sabritas' },
    { value: 'nestle', label: 'Nestlé' },
    { value: 'unilever', label: 'Unilever' },
    { value: 'procter', label: 'Procter & Gamble' }
  ];

  const storeOptions = [
    { value: 'tienda-centro', label: 'Tienda Centro' },
    { value: 'tienda-norte', label: 'Tienda Norte' },
    { value: 'tienda-sur', label: 'Tienda Sur' },
    { value: 'tienda-plaza', label: 'Tienda Plaza' }
  ];

  const reportTypeOptions = [
    { value: 'sales-overview', label: 'Resumen de Ventas' },
    { value: 'inventory-status', label: 'Estado de Inventario' },
    { value: 'product-performance', label: 'Rendimiento de Productos' },
    { value: 'profit-analysis', label: 'Análisis de Rentabilidad' },
    { value: 'stock-movement', label: 'Movimiento de Stock' },
    { value: 'supplier-analysis', label: 'Análisis de Proveedores' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleMultiSelectChange = (key, selectedValues) => {
    const newFilters = { ...filters, [key]: selectedValues };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      dateRange: 'last-30-days',
      startDate: '',
      endDate: '',
      categories: [],
      suppliers: [],
      stores: [],
      reportType: 'sales-overview',
      includeOutOfStock: false,
      includeLowStock: true
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  const applyFilters = () => {
    onFiltersChange(filters);
  };

  return (
    <div className={`bg-card border-r border-border transition-all duration-300 ${
      isCollapsed ? 'w-12' : 'w-80'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={20} className="text-primary" />
            <h3 className="font-semibold text-foreground">Filtros</h3>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="shrink-0"
        >
          <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
        </Button>
      </div>
      {!isCollapsed && (
        <div className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-200px)]">
          {/* Report Type */}
          <div>
            <Select
              label="Tipo de Reporte"
              options={reportTypeOptions}
              value={filters?.reportType}
              onChange={(value) => handleFilterChange('reportType', value)}
              className="mb-4"
            />
          </div>

          {/* Date Range */}
          <div>
            <Select
              label="Rango de Fechas"
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
              className="mb-4"
            />

            {filters?.dateRange === 'custom' && (
              <div className="grid grid-cols-1 gap-3 mt-3">
                <Input
                  label="Fecha Inicio"
                  type="date"
                  value={filters?.startDate}
                  onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
                />
                <Input
                  label="Fecha Fin"
                  type="date"
                  value={filters?.endDate}
                  onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
                />
              </div>
            )}
          </div>

          {/* Stores */}
          <div>
            <Select
              label="Tiendas"
              options={storeOptions}
              value={filters?.stores}
              onChange={(value) => handleMultiSelectChange('stores', value)}
              multiple
              searchable
              placeholder="Seleccionar tiendas"
              className="mb-4"
            />
          </div>

          {/* Categories */}
          <div>
            <Select
              label="Categorías"
              options={categoryOptions}
              value={filters?.categories}
              onChange={(value) => handleMultiSelectChange('categories', value)}
              multiple
              searchable
              placeholder="Seleccionar categorías"
              className="mb-4"
            />
          </div>

          {/* Suppliers */}
          <div>
            <Select
              label="Proveedores"
              options={supplierOptions}
              value={filters?.suppliers}
              onChange={(value) => handleMultiSelectChange('suppliers', value)}
              multiple
              searchable
              placeholder="Seleccionar proveedores"
              className="mb-4"
            />
          </div>

          {/* Additional Options */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Opciones Adicionales</h4>
            
            <Checkbox
              label="Incluir productos sin stock"
              checked={filters?.includeOutOfStock}
              onChange={(e) => handleFilterChange('includeOutOfStock', e?.target?.checked)}
            />
            
            <Checkbox
              label="Incluir productos con stock bajo"
              checked={filters?.includeLowStock}
              onChange={(e) => handleFilterChange('includeLowStock', e?.target?.checked)}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col space-y-2 pt-4 border-t border-border">
            <Button
              variant="default"
              onClick={applyFilters}
              iconName="Search"
              iconPosition="left"
              fullWidth
            >
              Aplicar Filtros
            </Button>
            
            <Button
              variant="outline"
              onClick={resetFilters}
              iconName="RotateCcw"
              iconPosition="left"
              fullWidth
            >
              Limpiar Filtros
            </Button>
          </div>

          {/* Quick Filters */}
          <div className="pt-4 border-t border-border">
            <h4 className="text-sm font-medium text-foreground mb-3">Filtros Rápidos</h4>
            <div className="grid grid-cols-1 gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  handleFilterChange('reportType', 'sales-overview');
                  handleFilterChange('dateRange', 'today');
                }}
                className="justify-start"
              >
                <Icon name="TrendingUp" size={16} className="mr-2" />
                Ventas de Hoy
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  handleFilterChange('reportType', 'inventory-status');
                  handleFilterChange('includeLowStock', true);
                }}
                className="justify-start"
              >
                <Icon name="AlertTriangle" size={16} className="mr-2" />
                Stock Bajo
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  handleFilterChange('reportType', 'product-performance');
                  handleFilterChange('dateRange', 'last-30-days');
                }}
                className="justify-start"
              >
                <Icon name="BarChart3" size={16} className="mr-2" />
                Top Productos
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportFilters;