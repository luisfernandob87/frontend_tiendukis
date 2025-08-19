import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ProductSearch from './components/ProductSearch';
import ShoppingCart from './components/ShoppingCart';
import PaymentSection from './components/PaymentSection';
import SaleConfirmation from './components/SaleConfirmation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const SalesRegistration = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [completedSale, setCompletedSale] = useState(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Mock recent products
  const mockRecentProducts = [
    { id: 1, name: 'Coca Cola 500ml', price: 2.50, stock: 24, category: 'Bebidas' },
    { id: 2, name: 'Pan Bimbo Blanco', price: 1.80, stock: 15, category: 'Panadería' },
    { id: 3, name: 'Leche Lala 1L', price: 3.20, stock: 8, category: 'Lácteos' },
    { id: 4, name: 'Sabritas Original 45g', price: 1.50, stock: 32, category: 'Snacks' }
  ];

  useEffect(() => {
    setRecentProducts(mockRecentProducts);

    // Load saved cart from localStorage
    const savedCart = localStorage.getItem('tienda-cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading saved cart:', error);
      }
    }

    // Monitor online/offline status
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('tienda-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleProductSelect = (product) => {
    const existingItem = cartItems?.find(item => item?.id === product?.id);
    
    if (existingItem) {
      if (existingItem?.quantity < product?.stock) {
        setCartItems(prev => prev?.map(item =>
          item?.id === product?.id
            ? { ...item, quantity: item?.quantity + 1 }
            : item
        ));
      }
    } else {
      setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
    }

    // Update recent products
    setRecentProducts(prev => {
      const filtered = prev?.filter(p => p?.id !== product?.id);
      return [product, ...filtered]?.slice(0, 6);
    });
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems(prev => prev?.map(item =>
      item?.id === itemId
        ? { ...item, quantity: Math.min(newQuantity, item?.stock) }
        : item
    ));
  };

  const handleRemoveItem = (itemId) => {
    setCartItems(prev => prev?.filter(item => item?.id !== itemId));
  };

  const handlePaymentComplete = async (paymentData) => {
    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate sale ID
      const saleId = `TKT-${Date.now()?.toString()?.slice(-6)}`;

      // Create sale record
      const saleRecord = {
        saleId,
        items: cartItems,
        payment: paymentData,
        timestamp: new Date()?.toISOString(),
        store: 'Tienda Centro',
        cashier: 'María González'
      };

      // Save to localStorage (offline capability)
      const savedSales = JSON.parse(localStorage.getItem('tienda-sales') || '[]');
      savedSales?.push(saleRecord);
      localStorage.setItem('tienda-sales', JSON.stringify(savedSales));

      // Update inventory (mock)
      cartItems?.forEach(item => {
        console.log(`Stock updated for ${item?.name}: ${item?.stock - item?.quantity}`);
      });

      setCompletedSale(saleRecord);
      setShowConfirmation(true);
      setCartItems([]);
      
    } catch (error) {
      console.error('Error processing payment:', error);
      alert('Error al procesar el pago. Intente nuevamente.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleNewSale = () => {
    setShowConfirmation(false);
    setCompletedSale(null);
  };

  const handlePrintReceipt = () => {
    // Mock print functionality
    console.log('Printing receipt for sale:', completedSale?.saleId);
    alert('Función de impresión activada');
  };

  const cartTotal = cartItems?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  const cartTotalWithTax = cartTotal * 1.16;

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} isMenuOpen={isSidebarOpen} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <main className="lg:ml-60 pt-16">
        <Breadcrumb />
        
        {/* Offline Indicator */}
        {isOffline && (
          <div className="bg-warning text-warning-foreground px-6 py-2 text-center">
            <div className="flex items-center justify-center space-x-2">
              <Icon name="WifiOff" size={16} />
              <span className="text-sm font-medium">Modo sin conexión - Las ventas se sincronizarán automáticamente</span>
            </div>
          </div>
        )}

        <div className="p-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Registro de Ventas</h1>
              <p className="text-muted-foreground mt-1">
                Procesa ventas rápidamente y mantén el inventario actualizado
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{cartItems?.length}</p>
                <p className="text-xs text-muted-foreground">Productos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-success">${cartTotalWithTax?.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Product Search & Cart */}
            <div className="lg:col-span-2 space-y-6">
              <ProductSearch 
                onProductSelect={handleProductSelect}
                recentProducts={recentProducts}
              />
              
              <ShoppingCart
                items={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
              />
            </div>

            {/* Right Column - Payment */}
            <div className="space-y-6">
              {cartItems?.length > 0 ? (
                <PaymentSection
                  total={cartTotalWithTax}
                  onPaymentComplete={handlePaymentComplete}
                  isProcessing={isProcessing}
                />
              ) : (
                <div className="bg-card border border-border rounded-lg p-6 text-center">
                  <Icon name="ShoppingCart" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Listo para Vender</h3>
                  <p className="text-muted-foreground mb-4">
                    Agrega productos al carrito para procesar la venta
                  </p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center justify-center space-x-2">
                      <Icon name="Scan" size={16} />
                      <span>Escanea códigos de barras</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Icon name="Search" size={16} />
                      <span>Busca por nombre o categoría</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Icon name="Clock" size={16} />
                      <span>Selecciona productos recientes</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-medium text-foreground mb-3">Acciones Rápidas</h3>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="History"
                    iconPosition="left"
                  >
                    Ventas Recientes
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Package"
                    iconPosition="left"
                  >
                    Consultar Stock
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Calculator"
                    iconPosition="left"
                  >
                    Calculadora
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Cart Summary */}
          {cartItems?.length > 0 && (
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {cartItems?.length} {cartItems?.length === 1 ? 'producto' : 'productos'}
                  </p>
                  <p className="text-lg font-bold text-primary">${cartTotalWithTax?.toFixed(2)}</p>
                </div>
                <Button
                  variant="default"
                  iconName="ArrowRight"
                  iconPosition="right"
                  onClick={() => {
                    document.querySelector('.lg\\:col-span-1')?.scrollIntoView({ 
                      behavior: 'smooth' 
                    });
                  }}
                >
                  Pagar
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      {/* Sale Confirmation Modal */}
      {showConfirmation && completedSale && (
        <SaleConfirmation
          saleData={completedSale}
          onNewSale={handleNewSale}
          onPrintReceipt={handlePrintReceipt}
        />
      )}
    </div>
  );
};

export default SalesRegistration;