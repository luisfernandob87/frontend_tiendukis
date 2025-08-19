import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AddProductModal = ({ isOpen, onClose, onSave, categories, suppliers }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    sku: '',
    barcode: '',
    category: '',
    supplier: '',
    price: '',
    cost: '',
    stock: '',
    minStock: '',
    unit: 'unidad',
    location: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const unitOptions = [
    { value: 'unidad', label: 'Unidad' },
    { value: 'kg', label: 'Kilogramo' },
    { value: 'litro', label: 'Litro' },
    { value: 'metro', label: 'Metro' },
    { value: 'caja', label: 'Caja' },
    { value: 'paquete', label: 'Paquete' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) newErrors.name = 'El nombre es obligatorio';
    if (!formData?.sku?.trim()) newErrors.sku = 'El SKU es obligatorio';
    if (!formData?.category) newErrors.category = 'La categoría es obligatoria';
    if (!formData?.price || formData?.price <= 0) newErrors.price = 'El precio debe ser mayor a 0';
    if (!formData?.stock || formData?.stock < 0) newErrors.stock = 'El stock no puede ser negativo';
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      await onSave(formData);
      handleClose();
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      sku: '',
      barcode: '',
      category: '',
      supplier: '',
      price: '',
      cost: '',
      stock: '',
      minStock: '',
      unit: 'unidad',
      location: '',
      notes: ''
    });
    setErrors({});
    onClose();
  };

  const generateSKU = () => {
    const timestamp = Date.now()?.toString()?.slice(-6);
    const random = Math.random()?.toString(36)?.substring(2, 5)?.toUpperCase();
    setFormData(prev => ({
      ...prev,
      sku: `PRD-${timestamp}-${random}`
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-card border border-border rounded-lg shadow-modal w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Agregar Nuevo Producto</h2>
            <p className="text-sm text-muted-foreground mt-1">Complete la información del producto</p>
          </div>
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Información Básica</h3>
              
              <Input
                label="Nombre del Producto"
                placeholder="Ej: Coca Cola 500ml"
                value={formData?.name}
                onChange={(e) => handleInputChange('name', e?.target?.value)}
                error={errors?.name}
                required
              />
              
              <Input
                label="Descripción"
                placeholder="Descripción detallada del producto"
                value={formData?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
              />
              
              <div className="flex space-x-2">
                <Input
                  label="SKU"
                  placeholder="Código único del producto"
                  value={formData?.sku}
                  onChange={(e) => handleInputChange('sku', e?.target?.value)}
                  error={errors?.sku}
                  required
                  className="flex-1"
                />
                <Button
                  variant="outline"
                  onClick={generateSKU}
                  className="mt-6"
                  iconName="RefreshCw"
                >
                  Generar
                </Button>
              </div>
              
              <Input
                label="Código de Barras"
                placeholder="Código de barras del producto"
                value={formData?.barcode}
                onChange={(e) => handleInputChange('barcode', e?.target?.value)}
              />
            </div>

            {/* Classification */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Clasificación</h3>
              
              <Select
                label="Categoría"
                options={categories?.map(cat => ({ value: cat?.id, label: cat?.name }))}
                value={formData?.category}
                onChange={(value) => handleInputChange('category', value)}
                error={errors?.category}
                required
                placeholder="Seleccionar categoría"
              />
              
              <Select
                label="Proveedor"
                options={suppliers?.map(sup => ({ value: sup?.id, label: sup?.name }))}
                value={formData?.supplier}
                onChange={(value) => handleInputChange('supplier', value)}
                placeholder="Seleccionar proveedor"
              />
              
              <Select
                label="Unidad de Medida"
                options={unitOptions}
                value={formData?.unit}
                onChange={(value) => handleInputChange('unit', value)}
              />
            </div>

            {/* Pricing */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Precios</h3>
              
              <Input
                label="Precio de Venta"
                type="number"
                placeholder="0.00"
                value={formData?.price}
                onChange={(e) => handleInputChange('price', e?.target?.value)}
                error={errors?.price}
                required
              />
              
              <Input
                label="Costo"
                type="number"
                placeholder="0.00"
                value={formData?.cost}
                onChange={(e) => handleInputChange('cost', e?.target?.value)}
                description="Precio de compra o costo del producto"
              />
            </div>

            {/* Inventory */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Inventario</h3>
              
              <Input
                label="Stock Inicial"
                type="number"
                placeholder="0"
                value={formData?.stock}
                onChange={(e) => handleInputChange('stock', e?.target?.value)}
                error={errors?.stock}
                required
              />
              
              <Input
                label="Stock Mínimo"
                type="number"
                placeholder="5"
                value={formData?.minStock}
                onChange={(e) => handleInputChange('minStock', e?.target?.value)}
                description="Cantidad mínima para alertas de stock bajo"
              />
              
              <Input
                label="Ubicación"
                placeholder="Ej: Estante A, Nivel 2"
                value={formData?.location}
                onChange={(e) => handleInputChange('location', e?.target?.value)}
              />
            </div>
          </div>

          {/* Notes */}
          <div className="mt-6">
            <Input
              label="Notas Adicionales"
              placeholder="Información adicional sobre el producto"
              value={formData?.notes}
              onChange={(e) => handleInputChange('notes', e?.target?.value)}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button variant="outline" onClick={handleClose}>
            Cancelar
          </Button>
          <Button 
            variant="default" 
            onClick={handleSave}
            loading={isLoading}
            iconName="Plus"
            iconPosition="left"
          >
            Agregar Producto
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddProductModal;