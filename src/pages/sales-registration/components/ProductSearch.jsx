import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const ProductSearch = ({ onProductSelect, recentProducts = [] }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const searchRef = useRef(null);
  const videoRef = useRef(null);

  // Mock product database
  const mockProducts = [
    { id: 1, name: 'Coca Cola 500ml', barcode: '7501055363057', price: 2.50, stock: 24, category: 'Bebidas' },
    { id: 2, name: 'Pan Bimbo Blanco', barcode: '7501030400016', price: 1.80, stock: 15, category: 'Panadería' },
    { id: 3, name: 'Leche Lala 1L', barcode: '7501020202020', price: 3.20, stock: 8, category: 'Lácteos' },
    { id: 4, name: 'Sabritas Original 45g', barcode: '7501011111111', price: 1.50, stock: 32, category: 'Snacks' },
    { id: 5, name: 'Agua Bonafont 600ml', barcode: '7501055555555', price: 1.20, stock: 18, category: 'Bebidas' },
    { id: 6, name: 'Galletas Marías Gamesa', barcode: '7501030303030', price: 2.00, stock: 12, category: 'Galletas' },
    { id: 7, name: 'Jabón Zote Rosa 200g', barcode: '7501040404040', price: 0.80, stock: 25, category: 'Limpieza' },
    { id: 8, name: 'Arroz Verde Valle 1kg', barcode: '7501050505050', price: 4.50, stock: 10, category: 'Abarrotes' }
  ];

  const filteredProducts = mockProducts?.filter(product =>
    product?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    product?.barcode?.includes(searchQuery) ||
    product?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const handleProductSelect = (product) => {
    onProductSelect(product);
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const handleBarcodeScanner = async () => {
    try {
      setIsCameraActive(true);
      // Mock barcode scanning - in real app would use camera API
      setTimeout(() => {
        const mockScannedBarcode = '7501055363057';
        const scannedProduct = mockProducts?.find(p => p?.barcode === mockScannedBarcode);
        if (scannedProduct) {
          handleProductSelect(scannedProduct);
        }
        setIsCameraActive(false);
      }, 2000);
    } catch (error) {
      console.error('Error accessing camera:', error);
      setIsCameraActive(false);
    }
  };

  const handleQuickSelect = (product) => {
    handleProductSelect(product);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-4">
      {/* Search Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Buscar Producto</h3>
        <Button
          variant="outline"
          size="sm"
          iconName="Scan"
          onClick={handleBarcodeScanner}
          disabled={isCameraActive}
          loading={isCameraActive}
        >
          {isCameraActive ? 'Escaneando...' : 'Escanear'}
        </Button>
      </div>
      {/* Search Input */}
      <div className="relative mb-4" ref={searchRef}>
        <Input
          type="search"
          placeholder="Buscar por nombre, código o categoría..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e?.target?.value);
            setShowSuggestions(e?.target?.value?.length > 0);
          }}
          className="pr-12"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <Icon name="Search" size={20} className="text-muted-foreground" />
        </div>

        {/* Search Suggestions */}
        {showSuggestions && searchQuery && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-modal z-50 max-h-64 overflow-y-auto">
            {filteredProducts?.length > 0 ? (
              filteredProducts?.map((product) => (
                <div
                  key={product?.id}
                  className="flex items-center justify-between p-3 hover:bg-muted cursor-pointer border-b border-border last:border-b-0"
                  onClick={() => handleProductSelect(product)}
                >
                  <div className="flex-1">
                    <p className="font-medium text-popover-foreground">{product?.name}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-sm text-muted-foreground">{product?.category}</span>
                      <span className="text-sm text-muted-foreground">Stock: {product?.stock}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">${product?.price?.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">{product?.barcode}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-muted-foreground">
                <Icon name="Search" size={24} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No se encontraron productos</p>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Recent Products */}
      {recentProducts?.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-muted-foreground mb-2">Productos Recientes</h4>
          <div className="flex flex-wrap gap-2">
            {recentProducts?.slice(0, 6)?.map((product) => (
              <Button
                key={product?.id}
                variant="outline"
                size="sm"
                onClick={() => handleQuickSelect(product)}
                className="text-xs"
              >
                {product?.name}
              </Button>
            ))}
          </div>
        </div>
      )}
      {/* Camera Modal */}
      {isCameraActive && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card border border-border rounded-lg p-6 max-w-sm w-full mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Scan" size={32} className="text-primary animate-pulse" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Escaneando Código</h3>
              <p className="text-muted-foreground mb-4">Apunta la cámara hacia el código de barras</p>
              <Button
                variant="outline"
                onClick={() => setIsCameraActive(false)}
                fullWidth
              >
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductSearch;