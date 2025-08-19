import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Input from '../../../components/ui/Input';

const ProductTable = ({ 
  products, 
  selectedProducts, 
  onProductSelect, 
  onSelectAll, 
  onSort, 
  sortField, 
  sortDirection,
  onQuickEdit,
  onProductAction 
}) => {
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleCellEdit = (productId, field, currentValue) => {
    setEditingCell(`${productId}-${field}`);
    setEditValue(currentValue);
  };

  const handleCellSave = (productId, field) => {
    onQuickEdit(productId, field, editValue);
    setEditingCell(null);
    setEditValue('');
  };

  const handleCellCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  const getStockStatus = (stock, minStock) => {
    if (stock === 0) return { label: 'Sin Stock', color: 'bg-error text-error-foreground' };
    if (stock <= minStock) return { label: 'Stock Bajo', color: 'bg-warning text-warning-foreground' };
    return { label: 'En Stock', color: 'bg-success text-success-foreground' };
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    })?.format(price);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })?.format(new Date(date));
  };

  const renderSortIcon = (field) => {
    if (sortField !== field) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return (
      <Icon 
        name={sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown'} 
        size={14} 
        className="text-primary" 
      />
    );
  };

  const renderEditableCell = (product, field, value) => {
    const cellKey = `${product?.id}-${field}`;
    const isEditing = editingCell === cellKey;

    if (isEditing) {
      return (
        <div className="flex items-center space-x-2">
          <Input
            type={field === 'price' ? 'number' : 'text'}
            value={editValue}
            onChange={(e) => setEditValue(e?.target?.value)}
            className="h-8 text-sm"
            onKeyDown={(e) => {
              if (e?.key === 'Enter') handleCellSave(product?.id, field);
              if (e?.key === 'Escape') handleCellCancel();
            }}
            autoFocus
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleCellSave(product?.id, field)}
            className="h-6 w-6"
          >
            <Icon name="Check" size={12} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCellCancel}
            className="h-6 w-6"
          >
            <Icon name="X" size={12} />
          </Button>
        </div>
      );
    }

    return (
      <div 
        className="cursor-pointer hover:bg-muted/50 px-2 py-1 rounded transition-colors duration-200"
        onClick={() => handleCellEdit(product?.id, field, value)}
      >
        {field === 'price' ? formatPrice(value) : value}
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={selectedProducts?.length === products?.length && products?.length > 0}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                />
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('name')}
                  className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200"
                >
                  <span>Producto</span>
                  {renderSortIcon('name')}
                </button>
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('sku')}
                  className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200"
                >
                  <span>SKU</span>
                  {renderSortIcon('sku')}
                </button>
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('category')}
                  className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200"
                >
                  <span>Categoría</span>
                  {renderSortIcon('category')}
                </button>
              </th>
              
              <th className="text-center px-4 py-3">
                <button
                  onClick={() => onSort('stock')}
                  className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200"
                >
                  <span>Stock</span>
                  {renderSortIcon('stock')}
                </button>
              </th>
              
              <th className="text-right px-4 py-3">
                <button
                  onClick={() => onSort('price')}
                  className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200"
                >
                  <span>Precio</span>
                  {renderSortIcon('price')}
                </button>
              </th>
              
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('lastUpdated')}
                  className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200"
                >
                  <span>Actualizado</span>
                  {renderSortIcon('lastUpdated')}
                </button>
              </th>
              
              <th className="text-center px-4 py-3">
                <span className="text-sm font-semibold text-foreground">Estado</span>
              </th>
              
              <th className="text-center px-4 py-3 w-32">
                <span className="text-sm font-semibold text-foreground">Acciones</span>
              </th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-border">
            {products?.map((product) => {
              const stockStatus = getStockStatus(product?.stock, product?.minStock);
              const isSelected = selectedProducts?.includes(product?.id);
              
              return (
                <tr 
                  key={product?.id} 
                  className={`hover:bg-muted/30 transition-colors duration-200 ${isSelected ? 'bg-primary/5' : ''}`}
                >
                  <td className="px-4 py-3">
                    <Checkbox
                      checked={isSelected}
                      onChange={(e) => onProductSelect(product?.id, e?.target?.checked)}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        <Icon name="Package" size={16} className="text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{product?.name}</div>
                        <div className="text-sm text-muted-foreground">{product?.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm text-foreground">{product?.sku}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">{product?.category}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {renderEditableCell(product, 'stock', product?.stock)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {renderEditableCell(product, 'price', product?.price)}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">
                      {formatDate(product?.lastUpdated)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${stockStatus?.color}`}>
                      {stockStatus?.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center space-x-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onProductAction('edit', product)}
                        className="h-8 w-8"
                      >
                        <Icon name="Edit" size={14} />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onProductAction('duplicate', product)}
                        className="h-8 w-8"
                      >
                        <Icon name="Copy" size={14} />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onProductAction('archive', product)}
                        className="h-8 w-8"
                      >
                        <Icon name="Archive" size={14} />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {products?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Package" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No se encontraron productos</h3>
          <p className="text-muted-foreground">Ajusta los filtros o agrega nuevos productos al catálogo.</p>
        </div>
      )}
    </div>
  );
};

export default ProductTable;