import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ShoppingCart = ({ items = [], onUpdateQuantity, onRemoveItem }) => {
  const subtotal = items?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  const tax = subtotal * 0.16; // 16% IVA
  const total = subtotal + tax;

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      onRemoveItem(itemId);
    } else {
      onUpdateQuantity(itemId, newQuantity);
    }
  };

  const handleSwipeGesture = (itemId, direction) => {
    const item = items?.find(i => i?.id === itemId);
    if (direction === 'left' && item) {
      handleQuantityChange(itemId, item?.quantity - 1);
    } else if (direction === 'right' && item) {
      handleQuantityChange(itemId, item?.quantity + 1);
    }
  };

  if (items?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 text-center">
        <Icon name="ShoppingCart" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
        <h3 className="text-lg font-medium text-foreground mb-2">Carrito Vacío</h3>
        <p className="text-muted-foreground">Busca y agrega productos para comenzar la venta</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Cart Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Carrito de Compras</h3>
        <div className="flex items-center space-x-2">
          <Icon name="ShoppingCart" size={20} className="text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            {items?.length} {items?.length === 1 ? 'artículo' : 'artículos'}
          </span>
        </div>
      </div>
      {/* Cart Items */}
      <div className="max-h-96 overflow-y-auto">
        {items?.map((item, index) => (
          <div
            key={item?.id}
            className="flex items-center p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors duration-200"
            onTouchStart={(e) => {
              const startX = e?.touches?.[0]?.clientX;
              const handleTouchEnd = (endEvent) => {
                const endX = endEvent?.changedTouches?.[0]?.clientX;
                const diff = startX - endX;
                if (Math.abs(diff) > 50) {
                  handleSwipeGesture(item?.id, diff > 0 ? 'left' : 'right');
                }
                document.removeEventListener('touchend', handleTouchEnd);
              };
              document.addEventListener('touchend', handleTouchEnd);
            }}
          >
            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate">{item?.name}</h4>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-sm text-muted-foreground">{item?.category}</span>
                <span className="text-sm font-medium text-primary">${item?.price?.toFixed(2)}</span>
              </div>
              {item?.stock <= 5 && (
                <div className="flex items-center space-x-1 mt-1">
                  <Icon name="AlertTriangle" size={14} className="text-warning" />
                  <span className="text-xs text-warning">Stock bajo: {item?.stock}</span>
                </div>
              )}
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center space-x-3 ml-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(item?.id, item?.quantity - 1)}
                className="h-8 w-8 rounded-full"
              >
                <Icon name="Minus" size={16} />
              </Button>
              
              <div className="flex flex-col items-center min-w-[60px]">
                <span className="text-lg font-semibold text-foreground">{item?.quantity}</span>
                <span className="text-xs text-muted-foreground">unidades</span>
              </div>
              
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(item?.id, item?.quantity + 1)}
                disabled={item?.quantity >= item?.stock}
                className="h-8 w-8 rounded-full"
              >
                <Icon name="Plus" size={16} />
              </Button>
            </div>

            {/* Line Total */}
            <div className="text-right ml-4 min-w-[80px]">
              <p className="text-lg font-semibold text-foreground">
                ${(item?.price * item?.quantity)?.toFixed(2)}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemoveItem(item?.id)}
                className="text-error hover:text-error h-6 p-1 mt-1"
              >
                <Icon name="Trash2" size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Cart Summary */}
      <div className="p-4 bg-muted/30 border-t border-border">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal:</span>
            <span className="font-medium text-foreground">${subtotal?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">IVA (16%):</span>
            <span className="font-medium text-foreground">${tax?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border">
            <span className="text-foreground">Total:</span>
            <span className="text-primary">${total?.toFixed(2)}</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex space-x-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            iconName="RotateCcw"
            onClick={() => items?.forEach(item => onRemoveItem(item?.id))}
            className="flex-1"
          >
            Limpiar
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Save"
            className="flex-1"
          >
            Guardar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;