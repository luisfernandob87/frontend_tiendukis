import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const UsersPermissionsTab = ({ storeId, onUserUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteData, setInviteData] = useState({
    name: '',
    username: '',
    password: '',
    storeId: 'store-1'
  });
  const [isLoading, setIsLoading] = useState(false);

  // Mock users data
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Carlos Mendoza',
      username: 'cmendoza',
      role: 'helper',
      status: 'active',
      lastActivity: '2025-01-17 14:30',
      joinDate: '2024-12-15',
      permissions: ['sales_register', 'inventory_view']
    },
    {
      id: 2,
      name: 'Ana García',
      username: 'agarcia',
      role: 'helper',
      status: 'inactive',
      lastActivity: '2025-01-15 09:15',
      joinDate: '2024-11-20',
      permissions: ['sales_register']
    },
    {
      id: 3,
      name: 'Luis Rodríguez',
      username: 'lrodriguez',
      role: 'manager',
      status: 'active',
      lastActivity: '2025-01-17 16:45',
      joinDate: '2024-10-05',
      permissions: ['sales_register', 'inventory_view', 'inventory_edit', 'reports_view']
    }
  ]);

  const roleOptions = [
    { value: 'helper', label: 'Ayudante', description: 'Registro de ventas básico' },
    { value: 'manager', label: 'Encargado', description: 'Gestión completa de inventario' }
  ];

  const storeOptions = [
    { value: 'store-1', label: 'Tienda Principal' },
    { value: 'store-2', label: 'Sucursal Centro' },
    { value: 'store-3', label: 'Bodega Norte' }
  ];

  const permissionLabels = {
    sales_register: 'Registro de Ventas',
    inventory_view: 'Ver Inventario',
    inventory_edit: 'Editar Inventario',
    reports_view: 'Ver Reportes'
  };

  const filteredUsers = users?.filter(user =>
    user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.username?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success bg-success/10';
      case 'inactive': return 'text-warning bg-warning/10';
      case 'suspended': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'Activo';
      case 'inactive': return 'Inactivo';
      case 'suspended': return 'Suspendido';
      default: return 'Desconocido';
    }
  };

  const getRoleLabel = (role) => {
    const roleOption = roleOptions?.find(r => r?.value === role);
    return roleOption ? roleOption?.label : role;
  };

  const handleStatusToggle = (userId) => {
    setUsers(prev => prev?.map(user => 
      user?.id === userId 
        ? { ...user, status: user?.status === 'active' ? 'inactive' : 'active' }
        : user
    ));
  };

  const handleRoleChange = (userId, newRole) => {
    setUsers(prev => prev?.map(user => 
      user?.id === userId 
        ? { 
            ...user, 
            role: newRole,
            permissions: newRole === 'manager' 
              ? ['sales_register', 'inventory_view', 'inventory_edit', 'reports_view']
              : ['sales_register', 'inventory_view']
          }
        : user
    ));
  };

  const handleInviteUser = async () => {
    if (!inviteData?.name || !inviteData.username || !inviteData.password || !inviteData.storeId) return;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser = {
        id: users?.length + 1,
        name: inviteData?.name,
        username: inviteData.username,
        // In a real app, never store plain text passwords
        // password: inviteData.password, 
        role: 'usuario',
        storeId: inviteData.storeId,
        status: 'inactive',
        lastActivity: 'Nunca',
        joinDate: new Date()?.toISOString()?.split('T')?.[0],
        permissions: ['sales_register', 'inventory_view']
      };
      
      setUsers(prev => [...prev, newUser]);
      setShowInviteModal(false);
      setInviteData({ name: '', username: '', password: '', storeId: 'store-1' });
    } catch (error) {
      console.error('Error inviting user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveUser = (userId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      setUsers(prev => prev?.filter(user => user?.id !== userId));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Usuarios y Permisos</h3>
          <p className="text-sm text-muted-foreground">
            Gestiona los usuarios que tienen acceso a esta tienda
          </p>
        </div>
        
        <Button
          variant="default"
          onClick={() => setShowInviteModal(true)}
          iconName="UserPlus"
          iconPosition="left"
        >
          Invitar Usuario
        </Button>
      </div>
      {/* Search */}
      <div className="w-full max-w-md">
        <Input
          type="search"
          placeholder="Buscar por nombre o usuario..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
        />
      </div>
      {/* Users Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30 border-b border-border">
              <tr>
                <th className="text-left p-4 font-medium text-foreground">Nombre Completo</th>
                <th className="text-left p-4 font-medium text-foreground">Usuario</th>
                <th className="text-left p-4 font-medium text-foreground">Estado</th>
                <th className="text-left p-4 font-medium text-foreground">Última Actividad</th>
                <th className="text-right p-4 font-medium text-foreground">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers?.map((user) => (
                <tr key={user?.id} className="border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {user?.name?.split(' ')?.map(n => n?.[0])?.join('')?.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user?.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-muted-foreground">@{user?.username}</p>
                  </td>
                  
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user?.status)}`}>
                      {getStatusLabel(user?.status)}
                    </span>
                  </td>
                  
                  <td className="p-4">
                    <p className="text-sm text-foreground">{user?.lastActivity}</p>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleStatusToggle(user?.id)}
                        iconName={user?.status === 'active' ? 'UserX' : 'UserCheck'}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveUser(user?.id)}
                        iconName="Trash2"
                        className="text-error hover:text-error"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredUsers?.length === 0 && (
          <div className="p-8 text-center">
            <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              {searchTerm ? 'No se encontraron usuarios' : 'No hay usuarios registrados'}
            </p>
          </div>
        )}
      </div>
      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg border border-border shadow-modal w-full max-w-md">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Invitar Usuario</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Envía una invitación para que se una a tu tienda
              </p>
            </div>
            
            <div className="p-6 space-y-4">
              <Input
                label="Nombre Completo"
                type="text"
                placeholder="Ej: Juan Pérez"
                value={inviteData?.name}
                onChange={(e) => setInviteData(prev => ({ ...prev, name: e?.target?.value }))}
                required
              />
              
              <Input
                label="Usuario"
                type="text"
                placeholder="Ej: jperez"
                value={inviteData?.username}
                onChange={(e) => setInviteData(prev => ({ ...prev, username: e?.target?.value }))}
                required
              />

              <Input
                label="Contraseña"
                type="password"
                placeholder="••••••••"
                value={inviteData?.password}
                onChange={(e) => setInviteData(prev => ({ ...prev, password: e?.target?.value }))}
                required
              />
              
              <Select
                label="Tienda"
                options={storeOptions}
                value={inviteData?.storeId}
                onChange={(value) => setInviteData(prev => ({ ...prev, storeId: value }))}
              />
            </div>
            
            <div className="p-6 border-t border-border flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowInviteModal(false)}
                disabled={isLoading}
              >
                Cancelar
              </Button>
              <Button
                variant="default"
                onClick={handleInviteUser}
                loading={isLoading}
                iconName="Send"
                iconPosition="left"
              >
                Enviar Invitación
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPermissionsTab;
