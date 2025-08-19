import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ onSearch, onBarcodeScan }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('name');
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const searchInputRef = useRef(null);

  const searchTypes = [
    { value: 'name', label: 'Nombre', icon: 'Package' },
    { value: 'sku', label: 'SKU', icon: 'Hash' },
    { value: 'barcode', label: 'Código de Barras', icon: 'Scan' },
    { value: 'description', label: 'Descripción', icon: 'FileText' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm, searchType);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, searchType, onSearch]);

  const handleBarcodeClick = async () => {
    setIsScanning(true);
    try {
      // Mock barcode scanning - in real app would use camera API
      await new Promise(resolve => setTimeout(resolve, 2000));
      const mockBarcode = '1234567890123';
      setSearchTerm(mockBarcode);
      setSearchType('barcode');
      onBarcodeScan(mockBarcode);
    } catch (error) {
      console.error('Barcode scanning failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSearchType('name');
    searchInputRef?.current?.focus();
  };

  const getCurrentSearchIcon = () => {
    const currentType = searchTypes?.find(type => type?.value === searchType);
    return currentType?.icon || 'Search';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center space-x-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <div className="relative">
            <Icon 
              name={getCurrentSearchIcon()} 
              size={20} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <Input
              ref={searchInputRef}
              type="text"
              placeholder={`Buscar por ${searchTypes?.find(t => t?.value === searchType)?.label?.toLowerCase()}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="pl-10 pr-10"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="icon"
                onClick={clearSearch}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6"
              >
                <Icon name="X" size={14} />
              </Button>
            )}
          </div>
        </div>

        {/* Search Type Selector */}
        <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
          {searchTypes?.map((type) => (
            <button
              key={type?.value}
              onClick={() => setSearchType(type?.value)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                searchType === type?.value
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              <Icon name={type?.icon} size={16} />
              <span className="hidden sm:inline">{type?.label}</span>
            </button>
          ))}
        </div>

        {/* Barcode Scanner */}
        <Button
          variant="outline"
          onClick={handleBarcodeClick}
          loading={isScanning}
          iconName="Scan"
          iconPosition="left"
          className="hidden sm:flex"
        >
          {isScanning ? 'Escaneando...' : 'Escanear'}
        </Button>

        {/* Advanced Search Toggle */}
        <Button
          variant="ghost"
          onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
          iconName={isAdvancedOpen ? 'ChevronUp' : 'ChevronDown'}
          iconPosition="right"
        >
          Avanzado
        </Button>
      </div>
      {/* Advanced Search Options */}
      {isAdvancedOpen && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Precio Mínimo"
              type="number"
              placeholder="0.00"
              className="text-sm"
            />
            <Input
              label="Precio Máximo"
              type="number"
              placeholder="1000.00"
              className="text-sm"
            />
            <Input
              label="Stock Mínimo"
              type="number"
              placeholder="0"
              className="text-sm"
            />
          </div>
          
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-sm text-foreground">Solo productos activos</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-sm text-foreground">Con stock disponible</span>
              </label>
            </div>
            
            <Button variant="outline" size="sm">
              Limpiar Filtros
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;