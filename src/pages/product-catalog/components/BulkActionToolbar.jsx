import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActionToolbar = ({ selectedCount, onBulkAction, onClearSelection }) => {
  const [selectedAction, setSelectedAction] = useState('');

  const bulkActions = [
    { value: 'update-price', label: 'Actualizar Precios' },
    { value: 'change-category', label: 'Cambiar Categoría' },
    { value: 'adjust-stock', label: 'Ajustar Stock' },
    { value: 'export', label: 'Exportar Seleccionados' },
    { value: 'archive', label: 'Archivar Productos' },
    { value: 'delete', label: 'Eliminar Productos' }
  ];

  const handleActionExecute = () => {
    if (selectedAction) {
      onBulkAction(selectedAction);
      setSelectedAction('');
    }
  };

  if (selectedCount === 0) return null;

  return (
    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="CheckSquare" size={20} className="text-primary" />
            <span className="font-medium text-foreground">
              {selectedCount} producto{selectedCount !== 1 ? 's' : ''} seleccionado{selectedCount !== 1 ? 's' : ''}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Select
              options={bulkActions}
              value={selectedAction}
              onChange={setSelectedAction}
              placeholder="Seleccionar acción"
              className="min-w-[200px]"
            />
            
            <Button
              variant="default"
              onClick={handleActionExecute}
              disabled={!selectedAction}
              iconName="Play"
              iconPosition="left"
            >
              Ejecutar
            </Button>
          </div>
        </div>
        
        <Button
          variant="ghost"
          onClick={onClearSelection}
          iconName="X"
          iconPosition="left"
        >
          Limpiar Selección
        </Button>
      </div>
    </div>
  );
};

export default BulkActionToolbar;