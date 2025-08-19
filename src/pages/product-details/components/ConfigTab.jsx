import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ConfigTab = ({ product, onConfigUpdate }) => {
  const [config, setConfig] = useState({
    barcode: product?.barcode || '',
    taxRate: product?.taxRate || 16,
    isActive: product?.isActive !== false,
    trackInventory: product?.trackInventory !== false,
    allowNegativeStock: product?.allowNegativeStock || false,
    requiresApproval: product?.requiresApproval || false,
    autoReorder: product?.autoReorder || false,
    reorderPoint: product?.reorderPoint || product?.minThreshold || 10,
    reorderQuantity: product?.reorderQuantity || 50,
    location: product?.location || '',
    notes: product?.notes || ''
  });

  const [isEditing, setIsEditing] = useState(false);

  const taxOptions = [
    { value: 0, label: '0% - Exento' },
    { value: 8, label: '8% - Reducido' },
    { value: 16, label: '16% - General' },
    { value: 21, label: '21% - Especial' }
  ];

  const locationOptions = [
    { value: 'estante-1', label: 'Estante 1' },
    { value: 'estante-2', label: 'Estante 2' },
    { value: 'refrigerador', label: 'Refrigerador' },
    { value: 'almacen', label: 'Almacén' },
    { value: 'mostrador', label: 'Mostrador' },
    { value: 'bodega', label: 'Bodega' }
  ];

  const handleConfigChange = (field, value) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    onConfigUpdate(config);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setConfig({
      barcode: product?.barcode || '',
      taxRate: product?.taxRate || 16,
      isActive: product?.isActive !== false,
      trackInventory: product?.trackInventory !== false,
      allowNegativeStock: product?.allowNegativeStock || false,
      requiresApproval: product?.requiresApproval || false,
      autoReorder: product?.autoReorder || false,
      reorderPoint: product?.reorderPoint || product?.minThreshold || 10,
      reorderQuantity: product?.reorderQuantity || 50,
      location: product?.location || '',
      notes: product?.notes || ''
    });
    setIsEditing(false);
  };

  const generateBarcode = () => {
    const newBarcode = '7' + Math.random()?.toString()?.slice(2, 14);
    handleConfigChange('barcode', newBarcode);
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Configuración del Producto</h2>
            <p className="text-sm text-muted-foreground">Ajustes avanzados y configuraciones especiales</p>
          </div>
          {!isEditing && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(true)}
              iconName="Settings"
              iconPosition="left"
            >
              Editar Configuración
            </Button>
          )}
        </div>

        <div className="space-y-6">
          {/* Product Status */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
              <Icon name="ToggleLeft" size={20} />
              Estado del Producto
            </h3>

            <div className="space-y-4">
              <Checkbox
                label="Producto Activo"
                description="El producto está disponible para venta"
                checked={config?.isActive}
                onChange={(e) => handleConfigChange('isActive', e?.target?.checked)}
                disabled={!isEditing}
              />

              <Checkbox
                label="Rastrear Inventario"
                description="Controlar automáticamente el stock del producto"
                checked={config?.trackInventory}
                onChange={(e) => handleConfigChange('trackInventory', e?.target?.checked)}
                disabled={!isEditing}
              />

              <Checkbox
                label="Permitir Stock Negativo"
                description="Permitir ventas aunque no haya stock disponible"
                checked={config?.allowNegativeStock}
                onChange={(e) => handleConfigChange('allowNegativeStock', e?.target?.checked)}
                disabled={!isEditing}
              />

              <Checkbox
                label="Requiere Aprobación"
                description="Las ventas de este producto requieren autorización"
                checked={config?.requiresApproval}
                onChange={(e) => handleConfigChange('requiresApproval', e?.target?.checked)}
                disabled={!isEditing}
              />
            </div>
          </div>

          {/* Barcode Configuration */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
              <Icon name="Scan" size={20} />
              Código de Barras
            </h3>

            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  label="Código de Barras"
                  type="text"
                  value={config?.barcode}
                  onChange={(e) => handleConfigChange('barcode', e?.target?.value)}
                  disabled={!isEditing}
                  placeholder="Escanear o ingresar código"
                  className="flex-1"
                />
                {isEditing && (
                  <div className="flex flex-col justify-end">
                    <Button
                      variant="outline"
                      size="default"
                      onClick={generateBarcode}
                      iconName="RefreshCw"
                      className="h-10"
                    />
                  </div>
                )}
              </div>

              {config?.barcode && (
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-center">
                    <div className="bg-white p-4 rounded border">
                      <div className="font-mono text-lg text-center mb-2">{config?.barcode}</div>
                      <div className="flex justify-center">
                        {/* Simple barcode representation */}
                        <div className="flex items-end gap-px">
                          {Array.from({ length: 12 }, (_, i) => (
                            <div
                              key={i}
                              className="bg-black"
                              style={{
                                width: '2px',
                                height: `${20 + (i % 3) * 10}px`
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tax Configuration */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
              <Icon name="Receipt" size={20} />
              Configuración Fiscal
            </h3>

            <Select
              label="Tasa de Impuesto"
              options={taxOptions}
              value={config?.taxRate}
              onChange={(value) => handleConfigChange('taxRate', value)}
              disabled={!isEditing}
              description="Selecciona la tasa de impuesto aplicable"
            />
          </div>

          {/* Auto Reorder Configuration */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
              <Icon name="RotateCw" size={20} />
              Reposición Automática
            </h3>

            <div className="space-y-4">
              <Checkbox
                label="Activar Reposición Automática"
                description="Generar órdenes de compra automáticamente cuando el stock sea bajo"
                checked={config?.autoReorder}
                onChange={(e) => handleConfigChange('autoReorder', e?.target?.checked)}
                disabled={!isEditing}
              />

              {config?.autoReorder && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-6">
                  <Input
                    label="Punto de Reposición"
                    type="number"
                    value={config?.reorderPoint}
                    onChange={(e) => handleConfigChange('reorderPoint', parseInt(e?.target?.value) || 0)}
                    disabled={!isEditing}
                    min="0"
                    description="Stock mínimo para activar reposición"
                  />

                  <Input
                    label="Cantidad a Reponer"
                    type="number"
                    value={config?.reorderQuantity}
                    onChange={(e) => handleConfigChange('reorderQuantity', parseInt(e?.target?.value) || 0)}
                    disabled={!isEditing}
                    min="1"
                    description="Cantidad a solicitar en cada reposición"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Location & Notes */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
              <Icon name="MapPin" size={20} />
              Ubicación y Notas
            </h3>

            <div className="space-y-4">
              <Select
                label="Ubicación en Tienda"
                options={locationOptions}
                value={config?.location}
                onChange={(value) => handleConfigChange('location', value)}
                disabled={!isEditing}
                placeholder="Seleccionar ubicación"
                description="Dónde se encuentra físicamente el producto"
              />

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Notas Adicionales
                </label>
                <textarea
                  value={config?.notes}
                  onChange={(e) => handleConfigChange('notes', e?.target?.value)}
                  disabled={!isEditing}
                  rows={3}
                  className={`
                    w-full px-3 py-2 border border-border rounded-lg text-foreground bg-input
                    ${isEditing 
                      ? 'focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent' :'bg-muted cursor-not-allowed'
                    }
                  `}
                  placeholder="Información adicional sobre el producto..."
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Información especial, instrucciones de manejo, etc.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
              <Button
                variant="default"
                onClick={handleSave}
                iconName="Save"
                iconPosition="left"
                className="sm:flex-1"
              >
                Guardar Configuración
              </Button>
              <Button
                variant="outline"
                onClick={handleCancel}
                iconName="X"
                iconPosition="left"
                className="sm:flex-1"
              >
                Cancelar
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConfigTab;