import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isOpen = false, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState({});

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/multi-store-dashboard',
      icon: 'BarChart3',
      roleRequired: 'owner',
      badge: null
    },
    {
      id: 'tiendas',
      label: 'Tiendas',
      path: '/store-management',
      icon: 'Store',
      roleRequired: 'owner',
      badge: null
    },
    {
      id: 'productos',
      label: 'Productos',
      icon: 'Package',
      roleRequired: null,
      badge: 3,
      children: [
        {
          id: 'catalog',
          label: 'Catálogo',
          path: '/product-catalog',
          icon: 'Grid3X3'
        },
        {
          id: 'details',
          label: 'Movimientos',
          path: '/product-details',
          icon: 'FileText'
        }
      ]
    },
    {
      id: 'ventas',
      label: 'Ventas',
      path: '/sales-registration',
      icon: 'ShoppingCart',
      roleRequired: null,
      badge: null
    },
    {
      id: 'reportes',
      label: 'Reportes',
      path: '/inventory-reports',
      icon: 'FileBarChart',
      roleRequired: 'owner',
      badge: null
    }
  ];

  // Mock user role - in real app this would come from auth context
  const userRole = 'owner'; // or 'helper'

  // Filter navigation based on user role
  const filteredNavigation = navigationItems?.filter(item => 
    !item?.roleRequired || item?.roleRequired === userRole
  );

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev?.[sectionId]
    }));
  };

  const handleNavigation = (path) => {
    navigate(path);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  const isActiveRoute = (path, children = null) => {
    if (children) {
      return children?.some(child => location?.pathname === child?.path);
    }
    return location?.pathname === path;
  };

  // Auto-expand sections with active routes
  useEffect(() => {
    const activeSection = navigationItems?.find(item => 
      item?.children && item?.children?.some(child => location?.pathname === child?.path)
    );
    if (activeSection) {
      setExpandedSections(prev => ({
        ...prev,
        [activeSection?.id]: true
      }));
    }
  }, [location?.pathname]);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo Section */}
      <div className="flex items-center px-6 py-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Store" size={20} className="text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">TiendaAdmin</h1>
            <p className="text-xs text-muted-foreground">Sistema de Inventario</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {filteredNavigation?.map((item) => (
          <div key={item?.id}>
            {/* Main Navigation Item */}
            <div
              className={`
                flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 ease-out group
                ${isActiveRoute(item?.path, item?.children) 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'text-foreground hover:bg-muted hover:scale-[1.02]'
                }
              `}
              onClick={() => {
                if (item?.children) {
                  toggleSection(item?.id);
                } else {
                  handleNavigation(item?.path);
                }
              }}
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  className={isActiveRoute(item?.path, item?.children) ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-foreground'}
                />
                <span className="font-medium">{item?.label}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                {/* Badge */}
                {item?.badge && (
                  <span className={`
                    px-2 py-0.5 text-xs font-medium rounded-full
                    ${isActiveRoute(item?.path, item?.children)
                      ? 'bg-primary-foreground/20 text-primary-foreground'
                      : 'bg-accent text-accent-foreground'
                    }
                  `}>
                    {item?.badge}
                  </span>
                )}
                
                {/* Expand Icon */}
                {item?.children && (
                  <Icon 
                    name="ChevronDown" 
                    size={16} 
                    className={`
                      transition-transform duration-200
                      ${expandedSections?.[item?.id] ? 'rotate-180' : ''}
                      ${isActiveRoute(item?.path, item?.children) ? 'text-primary-foreground' : 'text-muted-foreground'}
                    `}
                  />
                )}
              </div>
            </div>

            {/* Sub Navigation */}
            {item?.children && expandedSections?.[item?.id] && (
              <div className="ml-6 mt-2 space-y-1 border-l border-border pl-4">
                {item?.children?.map((child) => (
                  <div
                    key={child?.id}
                    className={`
                      flex items-center space-x-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 ease-out
                      ${location?.pathname === child?.path
                        ? 'bg-primary/10 text-primary border-l-2 border-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }
                    `}
                    onClick={() => handleNavigation(child?.path)}
                  >
                    <Icon 
                      name={child?.icon} 
                      size={16} 
                      className={location?.pathname === child?.path ? 'text-primary' : 'text-muted-foreground'}
                    />
                    <span className="text-sm font-medium">{child?.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-xs text-muted-foreground">Conectado</span>
          </div>
          <Button variant="ghost" size="icon">
            <Icon name="Settings" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-60 lg:bg-card lg:border-r lg:border-border lg:z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          {/* Sidebar */}
          <aside className="relative flex w-60 bg-card border-r border-border shadow-modal">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;