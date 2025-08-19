import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StoreSwitcher = ({ stores, currentStore, onStoreChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const handleStoreSelect = (store) => {
    onStoreChange(store);
    setIsExpanded(false);
  };

  const handleManageStores = () => {
    navigate('/store-management');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Cambiar Tienda</h2>
        <Button
          variant="outline"
          size="sm"
          iconName="Settings"
          onClick={handleManageStores}
        >
          Gestionar
        </Button>
      </div>
      <div className="space-y-3">
        {/* Current Store Display */}
        <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Store" size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{currentStore?.name}</h3>
                <p className="text-sm text-muted-foreground">{currentStore?.address}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-success">Activa</p>
              <p className="text-xs text-muted-foreground">{currentStore?.helpers} ayudantes</p>
            </div>
          </div>
        </div>

        {/* Store List Toggle */}
        <Button
          variant="ghost"
          fullWidth
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Ocultar otras tiendas' : `Ver todas las tiendas (${stores?.length - 1} más)`}
        </Button>

        {/* Other Stores List */}
        {isExpanded && (
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {stores?.filter(store => store?.id !== currentStore?.id)?.map((store) => (
                <div
                  key={store?.id}
                  className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors duration-200"
                  onClick={() => handleStoreSelect(store)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                        <Icon name="Store" size={16} className="text-muted-foreground" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-foreground">{store?.name}</h4>
                        <p className="text-xs text-muted-foreground">{store?.address}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`w-2 h-2 rounded-full ${store?.status === 'active' ? 'bg-success' : 'bg-warning'}`}></div>
                      <p className="text-xs text-muted-foreground mt-1">{store?.helpers} ayudantes</p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreSwitcher;