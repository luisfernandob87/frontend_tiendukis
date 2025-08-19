import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

// Simulación de tiendas iniciales
const initialStores = [
  { id: 1, name: 'Tienda Central', address: 'Av. Principal 123', phone: '+52 55 1234 5678' },
  { id: 2, name: 'Sucursal Norte', address: 'Calle Norte 456', phone: '+52 55 8765 4321' }
];

const StoreInfoTab = ({ onSave }) => {
  const [stores, setStores] = useState(initialStores);
  const [editingStoreId, setEditingStoreId] = useState(null);
  const [formData, setFormData] = useState({ name: '', address: '', phone: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isAdding, setIsAdding] = useState(false);

  // Selecciona tienda para editar
  const handleEditStore = (store) => {
    setEditingStoreId(store.id);
    setFormData({ name: store.name, address: store.address, phone: store.phone });
    setIsAdding(false);
    setErrors({});
  };

  // Inicia agregar nueva tienda
  const handleAddNewStore = () => {
    setEditingStoreId(null);
    setFormData({ name: '', address: '', phone: '' });
    setIsAdding(true);
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData?.name?.trim()) newErrors.name = 'El nombre de la tienda es obligatorio';
    if (!formData?.address?.trim()) newErrors.address = 'La dirección es obligatoria';
    if (!formData?.phone?.trim()) newErrors.phone = 'El teléfono es obligatorio';
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  // Guarda cambios de tienda existente o nueva
  const handleSave = async () => {
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      if (isAdding) {
        // Agregar nueva tienda
        const newStore = {
          id: Date.now(),
          ...formData
        };
        setStores(prev => [...prev, newStore]);
        if (onSave) await onSave(newStore);
      } else if (editingStoreId) {
        // Editar tienda existente
        setStores(prev =>
          prev.map(store =>
            store.id === editingStoreId ? { ...store, ...formData } : store
          )
        );
        if (onSave) await onSave({ id: editingStoreId, ...formData });
      }
      setEditingStoreId(null);
      setIsAdding(false);
      setFormData({ name: '', address: '', phone: '' });
    } catch (error) {
      console.error('Error saving store info:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Cancela edición/agregado
  const handleCancel = () => {
    setEditingStoreId(null);
    setIsAdding(false);
    setFormData({ name: '', address: '', phone: '' });
    setErrors({});
  };

  return (
    <div className="space-y-8">
      {/* Lista de tiendas */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Store" size={20} className="mr-2 text-primary" />
          Tiendas
        </h3>
        <ul className="mb-4">
          {stores.map(store => (
            <li key={store.id} className="flex items-center justify-between py-2 border-b">
              <span>
                <strong>{store.name}</strong> | {store.address} | {store.phone}
              </span>
              <Button
                variant="outline"
                size="sm"
                iconName="Edit"
                iconPosition="left"
                className="ml-2"
                onClick={() => handleEditStore(store)}
              >
                Editar
              </Button>
            </li>
          ))}
        </ul>
        <Button
          variant="default"
          iconName="Plus"
          iconPosition="left"
          onClick={handleAddNewStore}
        >
          Agregar Tienda
        </Button>
      </div>
      {/* Formulario de edición/agregado */}
      {(isAdding || editingStoreId) && (
        <div className="bg-card rounded-lg border border-border p-6 mt-4">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <Icon name={isAdding ? "Plus" : "Edit"} size={20} className="mr-2 text-primary" />
            {isAdding ? "Agregar Nueva Tienda" : "Editar Tienda"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nombre de la Tienda"
              type="text"
              placeholder="Ej: Tienda Central"
              value={formData?.name}
              onChange={(e) => handleInputChange('name', e?.target?.value)}
              error={errors?.name}
              required
            />
            <div className="md:col-span-2">
              <Input
                label="Dirección"
                type="text"
                placeholder="Calle, número, colonia, ciudad"
                value={formData?.address}
                onChange={(e) => handleInputChange('address', e?.target?.value)}
                error={errors?.address}
                required
              />
            </div>
            <Input
              label="Teléfono"
              type="tel"
              placeholder="Ej: +52 55 1234 5678"
              value={formData?.phone}
              onChange={(e) => handleInputChange('phone', e?.target?.value)}
              error={errors?.phone}
              required
            />
          </div>
          <div className="flex justify-end pt-4 border-t border-border gap-2">
            <Button
              variant="outline"
              onClick={handleCancel}
              iconName="X"
              iconPosition="left"
              className="min-w-32"
            >
              Cancelar
            </Button>
            <Button
              variant="default"
              onClick={handleSave}
              loading={isLoading}
              iconName="Save"
              iconPosition="left"
              className="min-w-32"
            >
              Guardar Cambios
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreInfoTab;