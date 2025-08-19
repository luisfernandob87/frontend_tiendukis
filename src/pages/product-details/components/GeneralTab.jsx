import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const GeneralTab = ({ product, isEditing, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: product?.name,
    description: product?.description,
    category: product?.category,
    supplier: product?.supplier,
    salePrice: product?.salePrice,
    costPrice: product?.costPrice
  });

  const categoryOptions = [
    { value: 'bebidas', label: 'Bebidas' },
    { value: 'snacks', label: 'Snacks' },
    { value: 'lacteos', label: 'Lácteos' },
    { value: 'panaderia', label: 'Panadería' },
    { value: 'limpieza', label: 'Limpieza' },
    { value: 'higiene', label: 'Higiene Personal' }
  ];

  const supplierOptions = [
    { value: 'coca-cola', label: 'Coca-Cola Company' },
    { value: 'bimbo', label: 'Grupo Bimbo' },
    { value: 'nestle', label: 'Nestlé' },
    { value: 'unilever', label: 'Unilever' },
    { value: 'pepsico', label: 'PepsiCo' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  const calculateMargin = () => {
    const margin = ((formData?.salePrice - formData?.costPrice) / formData?.salePrice) * 100;
    return margin?.toFixed(1);
  };

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Información General</h2>
            <p className="text-sm text-muted-foreground">Detalles básicos del producto</p>
          </div>
          {!isEditing && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSave(null, true)}
              iconName="Edit"
              iconPosition="left"
            >
              Editar
            </Button>
          )}
        </div>

        <div className="space-y-6">
          {/* Product Name */}
          <Input
            label="Nombre del Producto"
            type="text"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            disabled={!isEditing}
            required
            className="mb-4"
          />

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Descripción
            </label>
            <textarea
              value={formData?.description}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
              disabled={!isEditing}
              rows={3}
              className={`
                w-full px-3 py-2 border border-border rounded-lg text-foreground bg-input
                ${isEditing 
                  ? 'focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent' :'bg-muted cursor-not-allowed'
                }
              `}
              placeholder="Descripción del producto..."
            />
          </div>

          {/* Category & Supplier */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Categoría"
              options={categoryOptions}
              value={formData?.category}
              onChange={(value) => handleInputChange('category', value)}
              disabled={!isEditing}
              required
            />

            <Select
              label="Proveedor"
              options={supplierOptions}
              value={formData?.supplier}
              onChange={(value) => handleInputChange('supplier', value)}
              disabled={!isEditing}
              searchable
            />
          </div>

          {/* Pricing */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
              <Icon name="DollarSign" size={20} />
              Precios
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input
                label="Precio de Costo"
                type="number"
                value={formData?.costPrice}
                onChange={(e) => handleInputChange('costPrice', parseFloat(e?.target?.value) || 0)}
                disabled={!isEditing}
                required
                step="0.01"
                min="0"
              />

              <Input
                label="Precio de Venta"
                type="number"
                value={formData?.salePrice}
                onChange={(e) => handleInputChange('salePrice', parseFloat(e?.target?.value) || 0)}
                disabled={!isEditing}
                required
                step="0.01"
                min="0"
              />
            </div>

            {/* Margin Calculation */}
            <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
              <span className="text-sm font-medium text-foreground">Margen de Ganancia:</span>
              <span className={`text-lg font-bold ${
                calculateMargin() > 20 ? 'text-success' : 
                calculateMargin() > 10 ? 'text-warning' : 'text-error'
              }`}>
                {calculateMargin()}%
              </span>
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
                Guardar Cambios
              </Button>
              <Button
                variant="outline"
                onClick={onCancel}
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

export default GeneralTab;