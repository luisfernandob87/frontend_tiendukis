import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';

const SupplierFilter = ({ suppliers, selectedSuppliers, onSupplierChange }) => {
  const handleSupplierChange = (supplierId, checked) => {
    if (checked) {
      onSupplierChange([...selectedSuppliers, supplierId]);
    } else {
      onSupplierChange(selectedSuppliers?.filter(id => id !== supplierId));
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">Proveedores</h3>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {suppliers?.map(supplier => (
          <div key={supplier?.id} className="flex items-center py-2 px-2 rounded-md hover:bg-muted/50 transition-colors duration-200">
            <Checkbox
              checked={selectedSuppliers?.includes(supplier?.id)}
              onChange={(e) => handleSupplierChange(supplier?.id, e?.target?.checked)}
              className="mr-3"
            />
            
            <div className="flex-1 min-w-0">
              <span className="text-sm font-medium text-foreground truncate block">
                {supplier?.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {supplier?.productCount} productos
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SupplierFilter;