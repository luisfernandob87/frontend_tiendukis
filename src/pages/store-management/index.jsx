import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import StoreInfoTab from './components/StoreInfoTab';
import UsersPermissionsTab from './components/UsersPermissionsTab';
import ReportsTab from './components/ReportsTab';

const StoreManagement = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('info');
  const [currentStore, setCurrentStore] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock store data
  const mockStore = {
    id: 1,
    name: 'Tienda Centro',
    address: 'Av. Juárez 123, Centro, Ciudad de México',
    phone: '+52 55 1234 5678',
    email: 'centro@tiendaadmin.com',
    category: 'general',
    description: 'Tienda de abarrotes y productos básicos en el centro de la ciudad',
    status: 'active',
    createdAt: '2024-10-15',
    openingHours: {
      monday: { open: '08:00', close: '20:00', closed: false },
      tuesday: { open: '08:00', close: '20:00', closed: false },
      wednesday: { open: '08:00', close: '20:00', closed: false },
      thursday: { open: '08:00', close: '20:00', closed: false },
      friday: { open: '08:00', close: '20:00', closed: false },
      saturday: { open: '08:00', close: '18:00', closed: false },
      sunday: { open: '10:00', close: '16:00', closed: false }
    }
  };

  const tabs = [
    {
      id: 'info',
      label: 'Información General',
      icon: 'Store',
      description: 'Datos básicos y configuración de la tienda'
    },
    {
      id: 'users',
      label: 'Usuarios y Permisos',
      icon: 'Users',
      description: 'Gestión de empleados y permisos de acceso'
    },
    {
      id: 'reports',
      label: 'Reportes',
      icon: 'BarChart3',
      description: 'Análisis y estadísticas de rendimiento'
    }
  ];

  useEffect(() => {
    // Simulate loading store data
    const loadStoreData = async () => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCurrentStore(mockStore);
      } catch (error) {
        console.error('Error loading store data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStoreData();
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const handleStoreInfoSave = async (storeData) => {
    try {
      // Simulate API call to save store information
      await new Promise(resolve => setTimeout(resolve, 1500));
      setCurrentStore(prev => ({ ...prev, ...storeData }));
      
      // Show success message
      alert('Información de la tienda guardada exitosamente');
    } catch (error) {
      console.error('Error saving store info:', error);
      alert('Error al guardar la información. Inténtalo de nuevo.');
    }
  };

  const handleUserUpdate = async (userData) => {
    try {
      // Simulate API call to update user
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Usuario actualizado exitosamente');
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Error al actualizar usuario. Inténtalo de nuevo.');
    }
  };

  const handleConfigSave = async (configData) => {
    try {
      // Simulate API call to save configuration
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('Configuración guardada exitosamente');
    } catch (error) {
      console.error('Error saving configuration:', error);
      alert('Error al guardar la configuración. Inténtalo de nuevo.');
    }
  };

  const renderTabContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Cargando información de la tienda...</p>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'info':
        return (
          <StoreInfoTab 
            store={currentStore} 
            onSave={handleStoreInfoSave}
          />
        );
      case 'users':
        return (
          <UsersPermissionsTab 
            storeId={currentStore?.id} 
            onUserUpdate={handleUserUpdate}
          />
        );
      case 'config':
        return (
          <ConfigurationTab 
            storeId={currentStore?.id} 
            onConfigSave={handleConfigSave}
          />
        );
      case 'reports':
        return (
          <ReportsTab 
            storeId={currentStore?.id}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isMenuOpen={isSidebarOpen}
      />
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <main className="lg:ml-60 pt-16">
        <Breadcrumb />
        
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground flex items-center">
                  <Icon name="Store" size={32} className="mr-3 text-primary" />
                  Gestión de Tienda
                </h1>
                <p className="text-muted-foreground mt-2">
                  Configura y administra los aspectos operacionales de tu tienda
                </p>
              </div>
              
              {currentStore && (
                <div className="text-right">
                  <p className="text-lg font-semibold text-foreground">{currentStore?.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Creada el {new Date(currentStore.createdAt)?.toLocaleDateString('es-ES')}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mb-8">
            {/* Desktop Tabs */}
            <div className="hidden md:block">
              <div className="border-b border-border">
                <nav className="flex space-x-8">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => handleTabChange(tab?.id)}
                      className={`
                        flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200
                        ${activeTab === tab?.id
                          ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                        }
                      `}
                    >
                      <Icon name={tab?.icon} size={18} />
                      <span>{tab?.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Mobile Tab Selector */}
            <div className="md:hidden">
              <div className="grid grid-cols-2 gap-2">
                {tabs?.map((tab) => (
                  <Button
                    key={tab?.id}
                    variant={activeTab === tab?.id ? "default" : "outline"}
                    onClick={() => handleTabChange(tab?.id)}
                    iconName={tab?.icon}
                    iconPosition="left"
                    size="sm"
                    fullWidth
                  >
                    {tab?.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Tab Description */}
            <div className="mt-4 p-4 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">
                {tabs?.find(tab => tab?.id === activeTab)?.description}
              </p>
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-background">
            {renderTabContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default StoreManagement;