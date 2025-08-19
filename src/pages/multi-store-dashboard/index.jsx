import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import StoreMetricsCard from './components/StoreMetricsCard';
import StoreSwitcher from './components/StoreSwitcher';
import SalesChart from './components/SalesChart';
import QuickActionsPanel from './components/QuickActionsPanel';
import ActivityFeed from './components/ActivityFeed';
import PerformanceOverview from './components/PerformanceOverview';

const MultiStoreDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentStore, setCurrentStore] = useState(null);

  // Mock data for stores
  const stores = [
    {
      id: 'centro',
      name: 'Tienda Centro',
      address: 'Calle Mayor, 123',
      status: 'active',
      helpers: 3,
      revenue: 2250,
      products: 450
    },
    {
      id: 'norte',
      name: 'Tienda Norte',
      address: 'Av. del Norte, 45',
      status: 'active',
      helpers: 2,
      revenue: 1500,
      products: 320
    },
    {
      id: 'sur',
      name: 'Tienda Sur',
      address: 'Plaza Sur, 8',
      status: 'active',
      helpers: 3,
      revenue: 1250,
      products: 280
    }
  ];

  // Mock sales data for chart
  const salesData = [
    { date: '01/01', tiendaCentro: 180, tiendaNorte: 120, tiendaSur: 100 },
    { date: '02/01', tiendaCentro: 220, tiendaNorte: 150, tiendaSur: 130 },
    { date: '03/01', tiendaCentro: 190, tiendaNorte: 140, tiendaSur: 110 },
    { date: '04/01', tiendaCentro: 250, tiendaNorte: 180, tiendaSur: 160 },
    { date: '05/01', tiendaCentro: 280, tiendaNorte: 200, tiendaSur: 180 },
    { date: '06/01', tiendaCentro: 320, tiendaNorte: 220, tiendaSur: 200 },
    { date: '07/01', tiendaCentro: 300, tiendaNorte: 210, tiendaSur: 190 }
  ];

  // Initialize current store
  useEffect(() => {
    if (!currentStore && stores?.length > 0) {
      setCurrentStore(stores?.[0]);
    }
  }, [stores, currentStore]);

  // Calculate summary metrics
  const totalStores = stores?.length;
  const totalRevenue = stores?.reduce((sum, store) => sum + store?.revenue, 0);
  const totalHelpers = stores?.reduce((sum, store) => sum + store?.helpers, 0);
  const lowStockAlerts = 12; // Mock data

  const handleStoreChange = (store) => {
    setCurrentStore(store);
  };

  const handleMetricClick = (metric) => {
    switch (metric) {
      case 'stores': navigate('/store-management');
        break;
      case 'revenue': navigate('/sales-registration');
        break;
      case 'alerts': navigate('/inventory-reports');
        break;
      case 'helpers': navigate('/store-management');
        break;
      default:
        break;
    }
  };

  if (!currentStore) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header 
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isMenuOpen={isSidebarOpen}
      />
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      {/* Main Content */}
      <div className="lg:pl-60 pt-16">
        {/* Breadcrumb */}
        <Breadcrumb />

        {/* Dashboard Content */}
        <main className="p-6 space-y-6">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  ¡Bienvenida, María González!
                </h1>
                <p className="text-muted-foreground">
                  Aquí tienes un resumen de todas tus tiendas. Hoy es {new Date()?.toLocaleDateString('es-ES', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}.
                </p>
              </div>
              <div className="hidden md:block">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Última actualización</p>
                  <p className="text-sm font-medium text-foreground">
                    {new Date()?.toLocaleTimeString('es-ES', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StoreMetricsCard
              title="Total de Tiendas"
              value={totalStores}
              subtitle="Todas activas"
              icon="Store"
              color="primary"
              trend="up"
              trendValue="+0"
              onClick={() => handleMetricClick('stores')}
            />
            <StoreMetricsCard
              title="Ingresos Combinados"
              value={`€${totalRevenue?.toLocaleString()}`}
              subtitle="Este mes"
              icon="Euro"
              color="success"
              trend="up"
              trendValue="+12.5%"
              onClick={() => handleMetricClick('revenue')}
            />
            <StoreMetricsCard
              title="Alertas de Stock"
              value={lowStockAlerts}
              subtitle="Productos con stock bajo"
              icon="AlertTriangle"
              color="warning"
              trend="down"
              trendValue="-3"
              onClick={() => handleMetricClick('alerts')}
            />
            <StoreMetricsCard
              title="Ayudantes Activos"
              value={totalHelpers}
              subtitle="Conectados ahora"
              icon="Users"
              color="accent"
              trend="up"
              trendValue="+2"
              onClick={() => handleMetricClick('helpers')}
            />
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Store Switcher */}
            <div className="lg:col-span-1">
              <StoreSwitcher
                stores={stores}
                currentStore={currentStore}
                onStoreChange={handleStoreChange}
              />
            </div>

            {/* Right Column - Sales Chart */}
            <div className="lg:col-span-2">
              <SalesChart data={salesData} />
            </div>
          </div>

          {/* Analytics and Activity Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Performance Overview */}
            <div className="xl:col-span-2">
              <PerformanceOverview />
            </div>

            {/* Quick Actions Panel */}
            <div className="xl:col-span-1">
              <QuickActionsPanel />
            </div>
          </div>

          {/* Activity Feed */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <ActivityFeed />
            </div>

            {/* Additional Stats */}
            <div className="xl:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Estadísticas Rápidas</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span className="text-sm text-foreground">Ventas de hoy</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">€847</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm text-foreground">Productos vendidos</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">156</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-sm text-foreground">Transacciones</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">43</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-warning rounded-full"></div>
                      <span className="text-sm text-foreground">Ticket promedio</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">€19.70</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MultiStoreDashboard;