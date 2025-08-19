import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ReportFilters from './components/ReportFilters';
import KPICards from './components/KPICards';
import SalesChart from './components/SalesChart';
import ProductPerformanceChart from './components/ProductPerformanceChart';
import InventoryStatusTable from './components/InventoryStatusTable';
import ExportPanel from './components/ExportPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const InventoryReports = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filtersCollapsed, setFiltersCollapsed] = useState(false);
  const [exportPanelVisible, setExportPanelVisible] = useState(false);
  const [currentFilters, setCurrentFilters] = useState({});
  const [refreshing, setRefreshing] = useState(false);

  // Auto-collapse filters on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setFiltersCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleFiltersChange = (filters) => {
    setCurrentFilters(filters);
  };

  const handleExport = (exportConfig) => {
    console.log('Exporting with config:', exportConfig);
    
    // Simulate export process
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setExportPanelVisible(false);
      
      // In a real app, this would trigger the actual export
      const fileName = `reporte-inventario-${new Date()?.toISOString()?.split('T')?.[0]}.${exportConfig?.format}`;
      console.log(`Downloading: ${fileName}`);
      
      // Show success message (in a real app, you'd use a toast notification)
      alert(`Reporte exportado exitosamente: ${fileName}`);
    }, 2000);
  };

  const handleRefreshData = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const breadcrumbItems = [
    { label: 'Inicio', path: '/multi-store-dashboard', icon: 'Home' },
    { label: 'Reportes de Inventario', path: null, icon: 'FileBarChart', current: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header 
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        isMenuOpen={sidebarOpen}
      />
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      {/* Main Content */}
      <div className="lg:pl-60">
        <div className="pt-16">
          {/* Breadcrumb */}
          <Breadcrumb customItems={breadcrumbItems} />

          {/* Page Header */}
          <div className="px-6 py-6 border-b border-border bg-background">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Reportes de Inventario</h1>
                <p className="text-muted-foreground mt-1">
                  Análisis completo de rendimiento y estado del inventario
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={handleRefreshData}
                  loading={refreshing}
                  iconName="RefreshCw"
                  iconPosition="left"
                >
                  Actualizar
                </Button>
                
                <Button
                  onClick={() => setExportPanelVisible(true)}
                  iconName="Download"
                  iconPosition="left"
                >
                  Exportar
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Package" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">Total Productos</span>
                </div>
                <div className="text-2xl font-bold text-foreground mt-1">1,247</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-muted-foreground">Stock Bajo</span>
                </div>
                <div className="text-2xl font-bold text-warning mt-1">23</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="XCircle" size={16} className="text-error" />
                  <span className="text-sm font-medium text-muted-foreground">Sin Stock</span>
                </div>
                <div className="text-2xl font-bold text-error mt-1">8</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="DollarSign" size={16} className="text-success" />
                  <span className="text-sm font-medium text-muted-foreground">Valor Total</span>
                </div>
                <div className="text-2xl font-bold text-success mt-1">$89.2K</div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex">
            {/* Filters Sidebar */}
            <ReportFilters
              onFiltersChange={handleFiltersChange}
              isCollapsed={filtersCollapsed}
              onToggleCollapse={() => setFiltersCollapsed(!filtersCollapsed)}
            />

            {/* Main Content */}
            <div className="flex-1 p-6 space-y-6 overflow-hidden">
              {/* KPI Cards */}
              <KPICards dateRange={currentFilters?.dateRange} />

              {/* Charts Row */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <SalesChart dateRange={currentFilters?.dateRange} />
                <ProductPerformanceChart />
              </div>

              {/* Inventory Status Table */}
              <InventoryStatusTable />

              {/* Additional Insights */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-success/10 rounded-lg">
                      <Icon name="TrendingUp" size={20} className="text-success" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Tendencia Positiva</h3>
                      <p className="text-sm text-muted-foreground">Ventas en crecimiento</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Crecimiento mensual</span>
                      <span className="font-medium text-success">+12.5%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Productos estrella</span>
                      <span className="font-medium text-foreground">8 productos</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-warning/10 rounded-lg">
                      <Icon name="AlertCircle" size={20} className="text-warning" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Atención Requerida</h3>
                      <p className="text-sm text-muted-foreground">Productos a reponer</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Stock crítico</span>
                      <span className="font-medium text-error">8 productos</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Reposición sugerida</span>
                      <span className="font-medium text-warning">15 productos</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon name="Target" size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Objetivos del Mes</h3>
                      <p className="text-sm text-muted-foreground">Progreso actual</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Meta de ventas</span>
                      <span className="font-medium text-success">78% completado</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-success h-2 rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Export Panel */}
      <ExportPanel
        isVisible={exportPanelVisible}
        onToggle={() => setExportPanelVisible(!exportPanelVisible)}
        onExport={handleExport}
      />
      {/* Loading Overlay */}
      {refreshing && (
        <div className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40 flex items-center justify-center">
          <div className="bg-card border border-border rounded-lg p-6 shadow-modal">
            <div className="flex items-center space-x-3">
              <Icon name="RefreshCw" size={20} className="text-primary animate-spin" />
              <span className="text-foreground font-medium">Actualizando datos...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryReports;