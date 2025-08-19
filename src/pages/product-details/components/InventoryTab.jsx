import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const InventoryTab = ({ product, onStockUpdate }) => {
  const [adjustmentValue, setAdjustmentValue] = useState(1);
  const [adjustmentReason, setAdjustmentReason] = useState('');
  const [minThreshold, setMinThreshold] = useState(product?.minThreshold);
  const [isEditingThreshold, setIsEditingThreshold] = useState(false);

  const handleStockAdjustment = (type) => {
    const adjustment = type === 'add' ? adjustmentValue : -adjustmentValue;
    const newStock = Math.max(0, product?.stock + adjustment);
    
    onStockUpdate({
      newStock,
      adjustment,
      reason: adjustmentReason || `${type === 'add' ? 'Entrada' : 'Salida'} manual`,
      timestamp: new Date()?.toISOString()
    });

    setAdjustmentValue(1);
    setAdjustmentReason('');
  };

  const handleThresholdSave = () => {
    // In real app, this would update the product threshold
    setIsEditingThreshold(false);
  };

  const getStockStatusInfo = () => {
    if (product?.stock === 0) {
      return {
        status: 'Agotado',
        color: 'text-error',
        bgColor: 'bg-error/10',
        icon: 'AlertCircle'
      };
    } else if (product?.stock <= product?.minThreshold) {
      return {
        status: 'Stock Bajo',
        color: 'text-warning',
        bgColor: 'bg-warning/10',
        icon: 'AlertTriangle'
      };
    } else {
      return {
        status: 'Disponible',
        color: 'text-success',
        bgColor: 'bg-success/10',
        icon: 'CheckCircle'
      };
    }
  };

  const stockInfo = getStockStatusInfo();

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground">Control de Inventario</h2>
          <p className="text-sm text-muted-foreground">Gestión de stock y ajustes de inventario</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Current Stock Status */}
          <div className="space-y-6">
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
                <Icon name="Package" size={20} />
                Estado Actual
              </h3>

              <div className={`
                flex items-center justify-between p-4 rounded-lg border
                ${stockInfo?.bgColor} border-current/20
              `}>
                <div className="flex items-center gap-3">
                  <Icon name={stockInfo?.icon} size={24} className={stockInfo?.color} />
                  <div>
                    <p className="text-2xl font-bold text-foreground">{product?.stock}</p>
                    <p className="text-sm text-muted-foreground">unidades disponibles</p>
                  </div>
                </div>
                <div className={`
                  px-3 py-1 rounded-full text-sm font-medium
                  ${stockInfo?.color} ${stockInfo?.bgColor}
                `}>
                  {stockInfo?.status}
                </div>
              </div>

              {/* Stock Threshold */}
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Umbral Mínimo</span>
                  {!isEditingThreshold && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsEditingThreshold(true)}
                      iconName="Edit"
                    />
                  )}
                </div>
                
                {isEditingThreshold ? (
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={minThreshold}
                      onChange={(e) => setMinThreshold(parseInt(e?.target?.value) || 0)}
                      min="0"
                      className="flex-1"
                    />
                    <Button
                      variant="default"
                      size="sm"
                      onClick={handleThresholdSave}
                      iconName="Check"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setMinThreshold(product?.minThreshold);
                        setIsEditingThreshold(false);
                      }}
                      iconName="X"
                    />
                  </div>
                ) : (
                  <p className="text-lg font-semibold text-foreground">{product?.minThreshold} unidades</p>
                )}
              </div>
            </div>

            {/* Price Information */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
                <Icon name="DollarSign" size={20} />
                Información de Precios
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Precio de Costo:</span>
                  <span className="text-lg font-semibold text-foreground">${product?.costPrice}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Precio de Venta:</span>
                  <span className="text-lg font-semibold text-foreground">${product?.salePrice}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-border">
                  <span className="text-sm font-medium text-foreground">Valor Total en Stock:</span>
                  <span className="text-xl font-bold text-primary">
                    ${(product?.stock * product?.costPrice)?.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stock Adjustments */}
          <div className="space-y-6">
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
                <Icon name="Plus" size={20} />
                Ajustes de Stock
              </h3>

              <div className="space-y-4">
                {/* Adjustment Value */}
                <Input
                  label="Cantidad"
                  type="number"
                  value={adjustmentValue}
                  onChange={(e) => setAdjustmentValue(parseInt(e?.target?.value) || 1)}
                  min="1"
                  required
                />

                {/* Adjustment Reason */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Motivo (Opcional)
                  </label>
                  <textarea
                    value={adjustmentReason}
                    onChange={(e) => setAdjustmentReason(e?.target?.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-border rounded-lg text-foreground bg-input focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    placeholder="Ej: Reposición, Venta, Merma, etc."
                  />
                </div>

                {/* Quick Adjustment Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="success"
                    onClick={() => handleStockAdjustment('add')}
                    iconName="Plus"
                    iconPosition="left"
                    fullWidth
                  >
                    Agregar Stock
                  </Button>
                  <Button
                    variant="warning"
                    onClick={() => handleStockAdjustment('remove')}
                    iconName="Minus"
                    iconPosition="left"
                    fullWidth
                    disabled={product?.stock === 0}
                  >
                    Reducir Stock
                  </Button>
                </div>

                {/* Quick Amount Buttons */}
                <div className="border-t border-border pt-4">
                  <p className="text-sm font-medium text-foreground mb-2">Cantidades Rápidas:</p>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 5, 10, 25]?.map((amount) => (
                      <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        onClick={() => setAdjustmentValue(amount)}
                        className={adjustmentValue === amount ? 'bg-primary text-primary-foreground' : ''}
                      >
                        {amount}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Adjustments Preview */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
                <Icon name="History" size={20} />
                Últimos Movimientos
              </h3>

              <div className="space-y-3">
                {product?.recentMovements?.slice(0, 3)?.map((movement, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Icon 
                        name={movement?.type === 'in' ? 'ArrowUp' : 'ArrowDown'} 
                        size={16} 
                        className={movement?.type === 'in' ? 'text-success' : 'text-warning'}
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">{movement?.reason}</p>
                        <p className="text-xs text-muted-foreground">{movement?.date}</p>
                      </div>
                    </div>
                    <span className={`text-sm font-semibold ${
                      movement?.type === 'in' ? 'text-success' : 'text-warning'
                    }`}>
                      {movement?.type === 'in' ? '+' : '-'}{movement?.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                variant="ghost"
                size="sm"
                fullWidth
                className="mt-3"
                iconName="ExternalLink"
                iconPosition="right"
              >
                Ver Historial Completo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryTab;