import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Breadcrumb = ({ customItems = null }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Route mapping for breadcrumb generation
  const routeMap = {
    '/multi-store-dashboard': { label: 'Dashboard', icon: 'BarChart3' },
    '/store-management': { label: 'Gestión de Tiendas', icon: 'Store' },
    '/product-catalog': { label: 'Catálogo de Productos', icon: 'Grid3X3', parent: 'Productos' },
    '/product-details': { label: 'Detalles del Producto', icon: 'FileText', parent: 'Productos' },
    '/sales-registration': { label: 'Registro de Ventas', icon: 'ShoppingCart' },
    '/inventory-reports': { label: 'Reportes de Inventario', icon: 'FileBarChart' }
  };

  const generateBreadcrumbs = () => {
    if (customItems) return customItems;

    const currentRoute = routeMap?.[location?.pathname];
    if (!currentRoute) return [];

    const breadcrumbs = [
      { label: 'Inicio', path: '/multi-store-dashboard', icon: 'Home' }
    ];

    // Add parent if exists
    if (currentRoute?.parent) {
      breadcrumbs?.push({
        label: currentRoute?.parent,
        path: null,
        icon: 'Package'
      });
    }

    // Add current page (not clickable)
    if (location?.pathname !== '/multi-store-dashboard') {
      breadcrumbs?.push({
        label: currentRoute?.label,
        path: null,
        icon: currentRoute?.icon,
        current: true
      });
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs?.length <= 1) return null;

  const handleNavigation = (path) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <nav className="flex items-center space-x-2 px-6 py-4 bg-background border-b border-border" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbs?.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={16} 
                className="text-muted-foreground mx-2" 
              />
            )}
            
            <div className="flex items-center space-x-2">
              {item?.path ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavigation(item?.path)}
                  className="h-auto p-1 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Icon name={item?.icon} size={16} className="mr-1" />
                  <span className="text-sm font-medium">{item?.label}</span>
                </Button>
              ) : (
                <div className={`flex items-center space-x-1 px-1 ${
                  item?.current 
                    ? 'text-foreground' 
                    : 'text-muted-foreground'
                }`}>
                  <Icon name={item?.icon} size={16} />
                  <span className={`text-sm ${
                    item?.current ? 'font-semibold' : 'font-medium'
                  }`}>
                    {item?.label}
                  </span>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;