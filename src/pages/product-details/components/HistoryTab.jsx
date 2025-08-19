import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const HistoryTab = ({ product }) => {
  const [filterType, setFilterType] = useState('all');
  const [dateRange, setDateRange] = useState('week');
  const [searchTerm, setSearchTerm] = useState('');

  const filterOptions = [
    { value: 'all', label: 'Todos los Movimientos' },
    { value: 'sales', label: 'Ventas' },
    { value: 'restocks', label: 'Reposiciones' },
    { value: 'adjustments', label: 'Ajustes' },
    { value: 'returns', label: 'Devoluciones' }
  ];

  const dateRangeOptions = [
    { value: 'today', label: 'Hoy' },
    { value: 'week', label: 'Esta Semana' },
    { value: 'month', label: 'Este Mes' },
    { value: 'quarter', label: 'Último Trimestre' },
    { value: 'year', label: 'Este Año' }
  ];

  // Mock transaction history
  const transactionHistory = [
    {
      id: 1,
      type: 'sale',
      description: 'Venta registrada',
      quantity: -2,
      user: 'María González',
      timestamp: '2025-01-17 14:30:00',
      reference: 'VTA-001234',
      details: 'Venta al cliente - Efectivo'
    },
    {
      id: 2,
      type: 'restock',
      description: 'Reposición de inventario',
      quantity: +24,
      user: 'Carlos Mendoza',
      timestamp: '2025-01-17 09:15:00',
      reference: 'REP-005678',
      details: 'Entrega de proveedor Coca-Cola'
    },
    {
      id: 3,
      type: 'adjustment',
      description: 'Ajuste de inventario',
      quantity: -1,
      user: 'María González',
      timestamp: '2025-01-16 18:45:00',
      reference: 'AJU-002345',
      details: 'Producto dañado - Merma'
    },
    {
      id: 4,
      type: 'sale',
      description: 'Venta registrada',
      quantity: -3,
      user: 'Ana Rodríguez',
      timestamp: '2025-01-16 16:20:00',
      reference: 'VTA-001233',
      details: 'Venta al cliente - Tarjeta'
    },
    {
      id: 5,
      type: 'return',
      description: 'Devolución de cliente',
      quantity: +1,
      user: 'María González',
      timestamp: '2025-01-16 11:10:00',
      reference: 'DEV-000123',
      details: 'Producto en mal estado'
    },
    {
      id: 6,
      type: 'adjustment',
      description: 'Corrección de stock',
      quantity: +2,
      user: 'Carlos Mendoza',
      timestamp: '2025-01-15 20:30:00',
      reference: 'AJU-002344',
      details: 'Error en conteo anterior'
    }
  ];

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'sale': return 'ShoppingCart';
      case 'restock': return 'Package';
      case 'adjustment': return 'Edit';
      case 'return': return 'RotateCcw';
      default: return 'Activity';
    }
  };

  const getTransactionColor = (type, quantity) => {
    if (quantity > 0) return 'text-success';
    if (quantity < 0) return 'text-warning';
    return 'text-muted-foreground';
  };

  const getTransactionBg = (type) => {
    switch (type) {
      case 'sale': return 'bg-blue-50 border-blue-200';
      case 'restock': return 'bg-green-50 border-green-200';
      case 'adjustment': return 'bg-yellow-50 border-yellow-200';
      case 'return': return 'bg-purple-50 border-purple-200';
      default: return 'bg-muted/50 border-border';
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return {
      date: date?.toLocaleDateString('es-ES', { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric' 
      }),
      time: date?.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
  };

  const filteredHistory = transactionHistory?.filter(transaction => {
    if (filterType !== 'all' && transaction?.type !== filterType) return false;
    if (searchTerm && !transaction?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase()) &&
        !transaction?.user?.toLowerCase()?.includes(searchTerm?.toLowerCase()) &&
        !transaction?.reference?.toLowerCase()?.includes(searchTerm?.toLowerCase())) return false;
    return true;
  });

  const getTotalMovements = () => {
    const totalIn = filteredHistory?.filter(t => t?.quantity > 0)?.reduce((sum, t) => sum + t?.quantity, 0);
    const totalOut = Math.abs(filteredHistory?.filter(t => t?.quantity < 0)?.reduce((sum, t) => sum + t?.quantity, 0));
    return { totalIn, totalOut };
  };

  const { totalIn, totalOut } = getTotalMovements();

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground">Historial de Movimientos</h2>
          <p className="text-sm text-muted-foreground">Registro completo de transacciones del producto</p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-lg border border-border p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Tipo de Movimiento"
              options={filterOptions}
              value={filterType}
              onChange={setFilterType}
            />

            <Select
              label="Período"
              options={dateRangeOptions}
              value={dateRange}
              onChange={setDateRange}
            />

            <Input
              label="Buscar"
              type="search"
              placeholder="Buscar por descripción, usuario o referencia..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
            />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Icon name="ArrowUp" size={20} className="text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Entradas</p>
                <p className="text-xl font-bold text-success">+{totalIn}</p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/10 rounded-lg">
                <Icon name="ArrowDown" size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Salidas</p>
                <p className="text-xl font-bold text-warning">-{totalOut}</p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Icon name="Activity" size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Movimientos</p>
                <p className="text-xl font-bold text-foreground">{filteredHistory?.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction List */}
        <div className="bg-card rounded-lg border border-border">
          <div className="p-4 border-b border-border">
            <h3 className="text-lg font-medium text-foreground">Transacciones Recientes</h3>
          </div>

          <div className="divide-y divide-border">
            {filteredHistory?.length > 0 ? (
              filteredHistory?.map((transaction) => {
                const dateTime = formatDate(transaction?.timestamp);
                return (
                  <div key={transaction?.id} className={`p-4 hover:bg-muted/50 transition-colors duration-200 ${getTransactionBg(transaction?.type)}`}>
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="flex-shrink-0 p-2 bg-card rounded-lg border border-border">
                        <Icon 
                          name={getTransactionIcon(transaction?.type)} 
                          size={20} 
                          className="text-muted-foreground"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-foreground">{transaction?.description}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{transaction?.details}</p>
                            
                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Icon name="User" size={12} />
                                {transaction?.user}
                              </span>
                              <span className="flex items-center gap-1">
                                <Icon name="Hash" size={12} />
                                {transaction?.reference}
                              </span>
                            </div>
                          </div>

                          {/* Quantity & Date */}
                          <div className="text-right flex-shrink-0 ml-4">
                            <div className={`text-lg font-bold ${getTransactionColor(transaction?.type, transaction?.quantity)}`}>
                              {transaction?.quantity > 0 ? '+' : ''}{transaction?.quantity}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              <div>{dateTime?.date}</div>
                              <div>{dateTime?.time}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center">
                <Icon name="Search" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-medium text-foreground mb-2">No se encontraron movimientos</h3>
                <p className="text-sm text-muted-foreground">
                  Intenta ajustar los filtros para ver más resultados
                </p>
              </div>
            )}
          </div>

          {/* Load More */}
          {filteredHistory?.length > 0 && (
            <div className="p-4 border-t border-border">
              <Button
                variant="ghost"
                fullWidth
                iconName="ChevronDown"
                iconPosition="right"
              >
                Cargar Más Movimientos
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryTab;