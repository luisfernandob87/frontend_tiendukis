import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import { useStore } from '../../contexts/StoreContext';

// Import all components
import CategoryFilter from './components/CategoryFilter';
import PriceRangeFilter from './components/PriceRangeFilter';
import StockLevelFilter from './components/StockLevelFilter';
import SupplierFilter from './components/SupplierFilter';
import ProductTable from './components/ProductTable';
import BulkActionToolbar from './components/BulkActionToolbar';
import AddProductModal from './components/AddProductModal';
import SearchBar from './components/SearchBar';

const ProductCatalog = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('name');
  
  // Filter states
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [selectedStockLevels, setSelectedStockLevels] = useState([]);
  const [selectedSuppliers, setSelectedSuppliers] = useState([]);

  // Mock data
  const mockProducts = [
    {
      id: 1,
      name: "Coca Cola 500ml",
      description: "Bebida gaseosa sabor cola",
      sku: "CC-500-001",
      barcode: "1234567890123",
      category: "Bebidas",
      supplier: "Coca Cola Company",
      price: 1.50,
      cost: 0.90,
      stock: 45,
      minStock: 10,
      unit: "unidad",
      location: "Estante A1",
      lastUpdated: new Date(2025, 0, 15, 14, 30),
      status: "active"
    },
    {
      id: 2,
      name: "Pan Integral Bimbo",
      description: "Pan de molde integral 680g",
      sku: "PB-INT-680",
      barcode: "2345678901234",
      category: "Panadería",
      supplier: "Grupo Bimbo",
      price: 2.80,
      cost: 1.60,
      stock: 8,
      minStock: 15,
      unit: "unidad",
      location: "Estante B2",
      lastUpdated: new Date(2025, 0, 16, 9, 15),
      status: "active"
    },
    {
      id: 3,
      name: "Leche Entera Pascual 1L",
      description: "Leche entera UHT 1 litro",
      sku: "LP-ENT-1L",
      barcode: "3456789012345",
      category: "Lácteos",
      supplier: "Pascual",
      price: 1.20,
      cost: 0.85,
      stock: 0,
      minStock: 20,
      unit: "litro",
      location: "Nevera C1",
      lastUpdated: new Date(2025, 0, 14, 16, 45),
      status: "active"
    },
    {
      id: 4,
      name: "Aceite Oliva Carbonell 500ml",
      description: "Aceite de oliva virgen extra",
      sku: "AC-CAR-500",
      barcode: "4567890123456",
      category: "Aceites",
      supplier: "Carbonell",
      price: 4.50,
      cost: 2.80,
      stock: 25,
      minStock: 5,
      unit: "unidad",
      location: "Estante D3",
      lastUpdated: new Date(2025, 0, 17, 11, 20),
      status: "active"
    },
    {
      id: 5,
      name: "Arroz Calasparra 1kg",
      description: "Arroz bomba denominación origen",
      sku: "AR-CAL-1KG",
      barcode: "5678901234567",
      category: "Cereales",
      supplier: "Arroces Calasparra",
      price: 3.20,
      cost: 2.10,
      stock: 18,
      minStock: 8,
      unit: "kg",
      location: "Estante E1",
      lastUpdated: new Date(2025, 0, 16, 13, 10),
      status: "active"
    }
  ];

  const mockCategories = [
    {
      id: 1,
      name: "Bebidas",
      productCount: 45,
      children: [
        { id: 11, name: "Refrescos", productCount: 25 },
        { id: 12, name: "Agua", productCount: 15 },
        { id: 13, name: "Zumos", productCount: 5 }
      ]
    },
    {
      id: 2,
      name: "Alimentación",
      productCount: 120,
      children: [
        { id: 21, name: "Lácteos", productCount: 30 },
        { id: 22, name: "Panadería", productCount: 25 },
        { id: 23, name: "Cereales", productCount: 20 },
        { id: 24, name: "Aceites", productCount: 15 },
        { id: 25, name: "Conservas", productCount: 30 }
      ]
    },
    {
      id: 3,
      name: "Limpieza",
      productCount: 35,
      children: [
        { id: 31, name: "Detergentes", productCount: 15 },
        { id: 32, name: "Limpiadores", productCount: 20 }
      ]
    },
    {
      id: 4,
      name: "Higiene Personal",
      productCount: 50,
      children: [
        { id: 41, name: "Champús", productCount: 20 },
        { id: 42, name: "Jabones", productCount: 15 },
        { id: 43, name: "Pasta Dental", productCount: 15 }
      ]
    }
  ];

  const mockSuppliers = [
    { id: 1, name: "Coca Cola Company", productCount: 12 },
    { id: 2, name: "Grupo Bimbo", productCount: 18 },
    { id: 3, name: "Pascual", productCount: 8 },
    { id: 4, name: "Carbonell", productCount: 6 },
    { id: 5, name: "Arroces Calasparra", productCount: 4 },
    { id: 6, name: "Nestlé", productCount: 25 },
    { id: 7, name: "Unilever", productCount: 15 },
    { id: 8, name: "Procter & Gamble", productCount: 20 }
  ];

  // Filter and sort products
  const { currentStore } = useStore();

  const filteredProducts = mockProducts?.filter(product => {
    // Store filter
    if (!currentStore) return false;
    // Search filter
    if (searchTerm) {
      const searchValue = searchTerm?.toLowerCase();
      switch (searchType) {
        case 'name':
          if (!product?.name?.toLowerCase()?.includes(searchValue)) return false;
          break;
        case 'sku':
          if (!product?.sku?.toLowerCase()?.includes(searchValue)) return false;
          break;
        case 'barcode':
          if (!product?.barcode?.includes(searchValue)) return false;
          break;
        case 'description':
          if (!product?.description?.toLowerCase()?.includes(searchValue)) return false;
          break;
      }
    }

    // Category filter
    if (selectedCategories?.length > 0) {
      const categoryNames = mockCategories?.flatMap(cat => 
        [cat?.name, ...(cat?.children?.map(child => child?.name) || [])]
      );
      const selectedCategoryNames = selectedCategories?.map(id => 
        categoryNames?.find((_, index) => index === id - 1)
      )?.filter(Boolean);
      
      if (!selectedCategoryNames?.includes(product?.category)) return false;
    }

    // Price range filter
    if (product?.price < priceRange?.min || product?.price > priceRange?.max) return false;

    // Stock level filter
    if (selectedStockLevels?.length > 0) {
      const stockStatus = product?.stock === 0 ? 'out-of-stock' : 
                         product?.stock <= product?.minStock ? 'low-stock' : 'in-stock';
      if (!selectedStockLevels?.includes(stockStatus)) return false;
    }

    // Supplier filter
    if (selectedSuppliers?.length > 0) {
      const supplierNames = mockSuppliers?.map(sup => sup?.name);
      const selectedSupplierNames = selectedSuppliers?.map(id => 
        supplierNames?.find((_, index) => index === id - 1)
      )?.filter(Boolean);
      
      if (!selectedSupplierNames?.includes(product?.supplier)) return false;
    }

    return true;
  })?.sort((a, b) => {
    let aValue = a?.[sortField];
    let bValue = b?.[sortField];
    
    if (sortField === 'lastUpdated') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (typeof aValue === 'string') {
      aValue = aValue?.toLowerCase();
      bValue = bValue?.toLowerCase();
    }
    
    if (sortDirection === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const handleSearch = useCallback((term, type) => {
    setSearchTerm(term);
    setSearchType(type);
  }, []);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleProductSelect = (productId, selected) => {
    if (selected) {
      setSelectedProducts([...selectedProducts, productId]);
    } else {
      setSelectedProducts(selectedProducts?.filter(id => id !== productId));
    }
  };

  const handleSelectAll = (selected) => {
    if (selected) {
      setSelectedProducts(filteredProducts?.map(p => p?.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleBulkAction = (action) => {
    console.log(`Executing bulk action: ${action} on products:`, selectedProducts);
    // In real app, this would call the appropriate API
    setSelectedProducts([]);
  };

  const handleQuickEdit = (productId, field, value) => {
    console.log(`Quick edit: Product ${productId}, Field ${field}, Value ${value}`);
    // In real app, this would update the product via API
  };

  const handleProductAction = (action, product) => {
    console.log(`Product action: ${action}`, product);
    // In real app, this would handle the specific action
  };

  const handleAddProduct = async (productData) => {
    console.log('Adding new product:', productData);
    // In real app, this would save the product via API
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
  };

  const handleBarcodeScan = (barcode) => {
    console.log('Barcode scanned:', barcode);
    // In real app, this would search for the product by barcode
  };

  const handlePriceChange = useCallback((min, max) => {
    setPriceRange({ min, max });
  }, []);

  if (!currentStore) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Icon name="Store" size={48} className="text-primary mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Selecciona una Tienda</h2>
          <p className="text-muted-foreground">Por favor, selecciona una tienda en el menú superior para ver el catálogo de productos.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Catálogo de Productos - TiendaAdmin</title>
        <meta name="description" content="Gestiona tu catálogo de productos con herramientas avanzadas de búsqueda, filtrado y edición en línea." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} isMenuOpen={isSidebarOpen} />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="lg:ml-60 pt-16">
          <Breadcrumb />
          
          <div className="p-6">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Catálogo de Productos</h1>
                <p className="text-muted-foreground mt-1">
                  Gestiona tu inventario con herramientas avanzadas de búsqueda y edición
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button variant="outline" iconName="Download" iconPosition="left">
                  Exportar
                </Button>
                <Button 
                  variant="default" 
                  onClick={() => setIsAddModalOpen(true)}
                  iconName="Plus"
                  iconPosition="left"
                >
                  Agregar Producto
                </Button>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
              {/* Sidebar Filters */}
              <div className="lg:w-80 space-y-6">
                <div className="bg-card border border-border rounded-lg p-4">
                  <CategoryFilter
                    categories={mockCategories}
                    selectedCategories={selectedCategories}
                    onCategoryChange={setSelectedCategories}
                  />
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <PriceRangeFilter
                    minPrice={priceRange?.min}
                    maxPrice={priceRange?.max}
                    onPriceChange={handlePriceChange}
                  />
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <StockLevelFilter
                    selectedLevels={selectedStockLevels}
                    onLevelChange={setSelectedStockLevels}
                  />
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <SupplierFilter
                    suppliers={mockSuppliers}
                    selectedSuppliers={selectedSuppliers}
                    onSupplierChange={setSelectedSuppliers}
                  />
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1">
                <SearchBar
                  onSearch={handleSearch}
                  onBarcodeScan={handleBarcodeScan}
                />

                <BulkActionToolbar
                  selectedCount={selectedProducts?.length}
                  onBulkAction={handleBulkAction}
                  onClearSelection={() => setSelectedProducts([])}
                />

                {/* Results Summary */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">
                      Mostrando {filteredProducts?.length} de {mockProducts?.length} productos
                    </span>
                    {(searchTerm || selectedCategories?.length > 0 || selectedStockLevels?.length > 0 || selectedSuppliers?.length > 0) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSearchTerm('');
                          setSelectedCategories([]);
                          setSelectedStockLevels([]);
                          setSelectedSuppliers([]);
                          setPriceRange({ min: 0, max: 1000 });
                        }}
                        iconName="X"
                        iconPosition="left"
                      >
                        Limpiar Filtros
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Icon name="Grid3X3" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Vista de tabla</span>
                  </div>
                </div>

                <ProductTable
                  products={filteredProducts}
                  selectedProducts={selectedProducts}
                  onProductSelect={handleProductSelect}
                  onSelectAll={handleSelectAll}
                  onSort={handleSort}
                  sortField={sortField}
                  sortDirection={sortDirection}
                  onQuickEdit={handleQuickEdit}
                  onProductAction={handleProductAction}
                />

                {/* Pagination */}
                {filteredProducts?.length > 0 && (
                  <div className="flex items-center justify-between mt-6">
                    <div className="text-sm text-muted-foreground">
                      Página 1 de 1
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" disabled>
                        <Icon name="ChevronLeft" size={16} />
                      </Button>
                      <Button variant="outline" size="sm" disabled>
                        <Icon name="ChevronRight" size={16} />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        <AddProductModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddProduct}
          categories={mockCategories}
          suppliers={mockSuppliers}
        />
      </div>
    </>
  );
};

export default ProductCatalog;