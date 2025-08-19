import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProductHeader = ({ product, onEdit }) => {
  const navigate = useNavigate();

  const getStockStatusColor = (stock, minThreshold) => {
    if (stock === 0) return 'text-error';
    if (stock <= minThreshold) return 'text-warning';
    return 'text-success';
  };

  const getStockStatusBg = (stock, minThreshold) => {
    if (stock === 0) return 'bg-error/10';
    if (stock <= minThreshold) return 'bg-warning/10';
    return 'bg-success/10';
  };

  const getStockStatusText = (stock, minThreshold) => {
    if (stock === 0) return 'Agotado';
    if (stock <= minThreshold) return 'Stock Bajo';
    return 'Disponible';
  };

  return (
    <div className="bg-card border-b border-border">
      {/* Mobile Header */}
      <div className="lg:hidden px-4 py-3 flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/product-catalog')}
          iconName="ArrowLeft"
        />
        <h1 className="text-lg font-semibold text-foreground truncate mx-4">
          {product?.name}
        </h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={onEdit}
          iconName="Edit"
        />
      </div>
      {/* Product Info Section */}
      <div className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Product Image */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-lg overflow-hidden bg-muted border border-border">
              <Image
                src={product?.image}
                alt={product?.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex-1">
                {/* Desktop Title */}
                <div className="hidden lg:flex items-center justify-between mb-2">
                  <h1 className="text-2xl font-bold text-foreground">{product?.name}</h1>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onEdit}
                    iconName="Edit"
                    iconPosition="left"
                  >
                    Editar
                  </Button>
                </div>

                {/* SKU */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-muted-foreground">SKU:</span>
                  <code className="px-2 py-1 bg-muted rounded text-sm font-mono">
                    {product?.sku}
                  </code>
                </div>

                {/* Category & Supplier */}
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Icon name="Tag" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{product?.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Truck" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{product?.supplier}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center gap-4 mb-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Precio de Venta</span>
                    <p className="text-xl font-bold text-foreground">${product?.salePrice}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Precio de Costo</span>
                    <p className="text-lg font-semibold text-muted-foreground">${product?.costPrice}</p>
                  </div>
                </div>
              </div>

              {/* Stock Status */}
              <div className="flex-shrink-0">
                <div className={`
                  px-4 py-3 rounded-lg border
                  ${getStockStatusBg(product?.stock, product?.minThreshold)}
                  border-current/20
                `}>
                  <div className="text-center">
                    <div className={`
                      text-2xl font-bold mb-1
                      ${getStockStatusColor(product?.stock, product?.minThreshold)}
                    `}>
                      {product?.stock}
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">unidades</div>
                    <div className={`
                      px-2 py-1 rounded-full text-xs font-medium
                      ${getStockStatusColor(product?.stock, product?.minThreshold)}
                      ${getStockStatusBg(product?.stock, product?.minThreshold)}
                    `}>
                      {getStockStatusText(product?.stock, product?.minThreshold)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductHeader;