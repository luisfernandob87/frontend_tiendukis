import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ProductTabs = ({ activeTab, onTabChange, children }) => {
  const tabs = [
    { id: 'general', label: 'General', icon: 'Info' },
    { id: 'inventory', label: 'Inventario', icon: 'Package' },
    { id: 'history', label: 'Historial', icon: 'Clock' },
    { id: 'config', label: 'Configuración', icon: 'Settings' }
  ];

  return (
    <div className="flex-1 flex flex-col">
      {/* Mobile Tab Navigation */}
      <div className="lg:hidden bg-card border-b border-border">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => onTabChange(tab?.id)}
              className={`
                flex-shrink-0 flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors duration-200
                ${activeTab === tab?.id
                  ? 'text-primary border-primary bg-primary/5' :'text-muted-foreground border-transparent hover:text-foreground hover:border-border'
                }
              `}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Desktop Layout */}
      <div className="hidden lg:flex flex-1">
        {/* Desktop Sidebar Navigation */}
        <div className="w-64 bg-card border-r border-border">
          <nav className="p-4 space-y-2">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => onTabChange(tab?.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200
                  ${activeTab === tab?.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-foreground hover:bg-muted hover:scale-[1.02]'
                  }
                `}
              >
                <Icon 
                  name={tab?.icon} 
                  size={20} 
                  className={activeTab === tab?.id ? 'text-primary-foreground' : 'text-muted-foreground'}
                />
                <span className="font-medium">{tab?.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Desktop Content */}
        <div className="flex-1 bg-background">
          {children}
        </div>
      </div>
      {/* Mobile Content */}
      <div className="lg:hidden flex-1 bg-background">
        {children}
      </div>
    </div>
  );
};

export default ProductTabs;