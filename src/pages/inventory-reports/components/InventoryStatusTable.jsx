import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const InventoryStatusTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const statusOptions = [
    { value: 'all', label: 'Todos los Estados' },
    { value: 'in-stock', label: 'En Stock' },
    { value: 'low-stock', label: 'Stock Bajo' },
    { value: 'out-of-stock', label: 'Sin Stock' },
    { value: 'overstocked', label: 'Exceso de Stock' }
  ];

  const inventoryData = [
    {
      id: 'P001',
      name: 'Coca Cola 500ml',
      category: 'Bebidas',
      currentStock: 45,
      minStock: 20,
      maxStock: 100,
      avgSales: 12,
      lastRestock: '2024-08-15',
      supplier: 'Coca-Cola',
      status: 'in-stock',
      value: 675.00,
      turnoverRate: 4.2
    },
    {
      id: 'P002',
      name: 'Pan Bimbo Blanco',
      category: 'Panadería',
      currentStock: 8,
      minStock: 15,
      maxStock: 50,
      avgSales: 18,
      lastRestock: '2024-08-16',
      supplier: 'Grupo Bimbo',
      status: 'low-stock',
      value: 120.00,
      turnoverRate: 6.8
    },
    {
      id: 'P003',
      name: 'Leche Lala 1L',
      category: 'Lácteos',
      currentStock: 0,
      minStock: 25,
      maxStock: 80,
      avgSales: 15,
      lastRestock: '2024-08-12',
      supplier: 'Grupo Lala',
      status: 'out-of-stock',
      value: 0.00,
      turnoverRate: 0
    },
    {
      id: 'P004',
      name: 'Sabritas Original',
      category: 'Snacks',
      currentStock: 32,
      minStock: 10,
      maxStock: 60,
      avgSales: 8,
      lastRestock: '2024-08-14',
      supplier: 'Sabritas',
      status: 'in-stock',
      value: 320.00,
      turnoverRate: 3.5
    },
    {
      id: 'P005',
      name: 'Detergente Ace 1kg',
      category: 'Limpieza',
      currentStock: 85,
      minStock: 15,
      maxStock: 40,
      avgSales: 3,
      lastRestock: '2024-08-10',
      supplier: 'P&G',
      status: 'overstocked',
      value: 1275.00,
      turnoverRate: 1.2
    },
    {
      id: 'P006',
      name: 'Yogurt Danone Natural',
      category: 'Lácteos',
      currentStock: 12,
      minStock: 20,
      maxStock: 60,
      avgSales: 10,
      lastRestock: '2024-08-16',
      supplier: 'Danone',
      status: 'low-stock',
      value: 180.00,
      turnoverRate: 4.8
    },
    {
      id: 'P007',
      name: 'Agua Bonafont 1L',
      category: 'Bebidas',
      currentStock: 28,
      minStock: 30,
      maxStock: 120,
      avgSales: 20,
      lastRestock: '2024-08-15',
      supplier: 'Bonafont',
      status: 'low-stock',
      value: 280.00,
      turnoverRate: 5.5
    },
    {
      id: 'P008',
      name: 'Galletas Oreo',
      category: 'Dulces',
      currentStock: 18,
      minStock: 12,
      maxStock: 48,
      avgSales: 6,
      lastRestock: '2024-08-13',
      supplier: 'Mondelez',
      status: 'in-stock',
      value: 270.00,
      turnoverRate: 2.8
    }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      'in-stock': { label: 'En Stock', color: 'bg-success/10 text-success', icon: 'CheckCircle' },
      'low-stock': { label: 'Stock Bajo', color: 'bg-warning/10 text-warning', icon: 'AlertTriangle' },
      'out-of-stock': { label: 'Sin Stock', color: 'bg-error/10 text-error', icon: 'XCircle' },
      'overstocked': { label: 'Exceso', color: 'bg-primary/10 text-primary', icon: 'TrendingUp' }
    };

    const config = statusConfig?.[status] || statusConfig?.['in-stock'];

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} className="mr-1" />
        {config?.label}
      </span>
    );
  };

  const getStockPercentage = (current, min, max) => {
    if (current === 0) return 0;
    return Math.round((current / max) * 100);
  };

  const getStockBarColor = (status) => {
    switch (status) {
      case 'out-of-stock': return 'bg-error';
      case 'low-stock': return 'bg-warning';
      case 'overstocked': return 'bg-primary';
      default: return 'bg-success';
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig?.key !== columnKey) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  const filteredData = inventoryData?.filter(item => {
    const matchesSearch = item?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         item?.category?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         item?.supplier?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item?.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const sortedData = [...filteredData]?.sort((a, b) => {
    if (!sortConfig?.key) return 0;
    
    const aValue = a?.[sortConfig?.key];
    const bValue = b?.[sortConfig?.key];
    
    if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedData?.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Estado del Inventario</h3>
            <p className="text-sm text-muted-foreground">
              Monitoreo detallado de stock por producto
            </p>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Input
              type="search"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full sm:w-64"
            />
            
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-full sm:w-48"
            />
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Producto</span>
                  {getSortIcon('name')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('category')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Categoría</span>
                  {getSortIcon('category')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('currentStock')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Stock Actual</span>
                  {getSortIcon('currentStock')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('avgSales')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Venta Promedio</span>
                  {getSortIcon('avgSales')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('turnoverRate')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Rotación</span>
                  {getSortIcon('turnoverRate')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('value')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Valor</span>
                  {getSortIcon('value')}
                </button>
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedData?.map((item) => (
              <tr key={item?.id} className="hover:bg-muted/25 transition-colors duration-150">
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-foreground">{item?.name}</div>
                    <div className="text-xs text-muted-foreground">ID: {item?.id}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-foreground">{item?.category}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">{item?.currentStock}</span>
                      <span className="text-xs text-muted-foreground">
                        {getStockPercentage(item?.currentStock, item?.minStock, item?.maxStock)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${getStockBarColor(item?.status)}`}
                        style={{ 
                          width: `${Math.min(getStockPercentage(item?.currentStock, item?.minStock, item?.maxStock), 100)}%` 
                        }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Min: {item?.minStock} | Max: {item?.maxStock}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {getStatusBadge(item?.status)}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-foreground">{item?.avgSales}/día</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-foreground">{item?.turnoverRate}x</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-foreground">
                    ${item?.value?.toLocaleString()}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="icon">
                      <Icon name="Eye" size={16} />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Icon name="Edit" size={16} />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Icon name="Package" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Mostrando {startIndex + 1} a {Math.min(startIndex + itemsPerPage, sortedData?.length)} de {sortedData?.length} productos
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                iconName="ChevronLeft"
              >
                Anterior
              </Button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)?.map(page => (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-8 h-8"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Siguiente
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryStatusTable;