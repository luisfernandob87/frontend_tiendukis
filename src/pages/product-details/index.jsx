import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';

// Mock de productos para búsqueda
const mockProducts = [
  { id: '1', name: 'Coca Cola 500ml', stock: 15, category: 'Bebidas', barcode: '7501234567890' },
  { id: '2', name: 'Pepsi 600ml', stock: 20, category: 'Bebidas', barcode: '7501234567891' },
  { id: '3', name: 'Pan Bimbo Blanco', stock: 10, category: 'Panadería', barcode: '7501234567892' },
  { id: '4', name: 'Leche Lala 1L', stock: 8, category: 'Lácteos', barcode: '7501234567893' }
];

const movementReasons = {
  in: [
    'Compra a proveedor',
    'Reposición',
    'Ajuste positivo',
    'Devolución de cliente'
  ],
  out: [
    'Venta',
    'Ajuste negativo',
    'Vencimiento',
    'Producto dañado'
  ]
};

const AddInventoryMovement = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [cartItems, setCartItems] = useState([]);
  const [movementType, setMovementType] = useState('in');
  const [reason, setReason] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const handleMenuToggle = () => setIsSidebarOpen(!isSidebarOpen);
  const handleSidebarClose = () => setIsSidebarOpen(false);

  // Buscar productos por nombre, categoría o código de barras
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    setFilteredProducts(
      mockProducts.filter(
        p =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.barcode.includes(term)
      )
    );
  };

  // Agregar producto al carrito de movimientos
  const handleAddToCart = (product) => {
    const exists = cartItems.find(item => item.id === product.id);
    if (exists) {
      setCartItems(prev =>
        prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
            : item
        )
      );
    } else {
      setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
    }
  };

  // Actualizar cantidad
  const handleUpdateQuantity = (id, qty) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, Math.min(qty, item.stock)) }
          : item
      )
    );
  };

  // Eliminar producto del carrito
  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Registrar movimiento completo
  const handleRegisterMovement = (e) => {
    e.preventDefault();
    if (!reason || cartItems.length === 0) return;
    setConfirmation({
      movementType,
      reason,
      items: cartItems,
      date: new Date().toLocaleString('es-ES')
    });
    setCartItems([]);
    setReason('');
    setSearchTerm('');
    setFilteredProducts(mockProducts);
  };

  const customBreadcrumbs = [
    { label: 'Inicio', path: '/multi-store-dashboard', icon: 'Home' },
    { label: 'Inventario', path: null, icon: 'Package' },
    { label: 'Registrar movimiento', path: null, icon: 'Plus', current: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={handleMenuToggle} isMenuOpen={isSidebarOpen} />
      <Sidebar isOpen={isSidebarOpen} onClose={handleSidebarClose} />
      <main className="lg:pl-60 pt-16">
        <Breadcrumb customItems={customBreadcrumbs} />
        <div className="max-w-3xl mx-auto mt-8 bg-card p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Registrar movimiento de inventario</h2>
          {/* Tipo de movimiento y motivo */}
          <form onSubmit={handleRegisterMovement} className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block mb-1 font-medium text-foreground">Tipo de movimiento</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-background text-foreground"
                  value={movementType}
                  onChange={e => {
                    setMovementType(e.target.value);
                    setReason('');
                  }}
                >
                  <option value="in">Ingreso</option>
                  <option value="out">Salida</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block mb-1 font-medium text-foreground">Motivo</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-background text-foreground"
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  required
                >
                  <option value="">Selecciona un motivo</option>
                  {movementReasons[movementType].map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>
            {/* Buscador de productos */}
            <div>
              <label className="block mb-1 font-medium text-foreground">Buscar producto</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2 bg-background text-foreground"
                placeholder="Nombre, categoría o código de barras"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
            {/* Resultados de búsqueda */}
            {filteredProducts.length > 0 && (
              <div className="mb-4">
                <ul>
                  {filteredProducts.map(product => (
                    <li key={product.id} className="flex items-center justify-between py-2 border-b text-foreground">
                      <span>
                        <strong>{product.name}</strong> ({product.category}) - Stock: {product.stock}
                      </span>
                      <button
                        type="button"
                        className="bg-primary text-white px-3 py-1 rounded hover:bg-primary/90"
                        onClick={() => handleAddToCart(product)}
                        disabled={cartItems.some(item => item.id === product.id && item.quantity >= product.stock)}
                      >
                        Agregar
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {/* Carrito de productos */}
            {cartItems.length > 0 && (
              <div className="mb-4">
                <h3 className="font-bold mb-2 text-foreground">Productos seleccionados:</h3>
                <ul>
                  {cartItems.map(item => (
                    <li key={item.id} className="flex items-center justify-between bg-muted p-2 rounded mb-2 text-foreground">
                      <span>
                        <strong>{item.name}</strong> | Cantidad: 
                        <input
                          type="number"
                          min="1"
                          max={item.stock}
                          value={item.quantity}
                          onChange={e => handleUpdateQuantity(item.id, Number(e.target.value))}
                          className="mx-2 w-16 border rounded px-2 py-1 bg-background text-foreground"
                        />
                        | Stock actual: {item.stock}
                      </span>
                      <button
                        className="ml-4 text-red-600 hover:underline"
                        onClick={() => handleRemoveItem(item.id)}
                        type="button"
                      >
                        Eliminar
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700 mt-2"
                >
                  Registrar movimiento
                </button>
              </div>
            )}
          </form>
          {/* Confirmación */}
          {confirmation && (
            <div className="mt-6 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 p-4 rounded">
              <h3 className="font-bold text-green-700 dark:text-green-400 mb-2">¡Movimiento registrado!</h3>
              <p className="text-foreground"><strong>Tipo:</strong> {confirmation.movementType === 'in' ? 'Ingreso' : 'Salida'}</p>
              <p className="text-foreground"><strong>Motivo:</strong> {confirmation.reason}</p>
              <p className="text-foreground"><strong>Fecha:</strong> {confirmation.date}</p>
              <ul className="mt-2">
                {confirmation.items.map((item, idx) => (
                  <li key={idx} className="text-foreground">
                    <strong>{item.name}</strong> | Cantidad: {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AddInventoryMovement;