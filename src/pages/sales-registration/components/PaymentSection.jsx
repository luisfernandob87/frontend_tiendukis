import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

import { Checkbox } from '../../../components/ui/Checkbox';

const PaymentSection = ({ total, onPaymentComplete, isProcessing }) => {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cashReceived, setCashReceived] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [sendReceipt, setSendReceipt] = useState(false);
  const [change, setChange] = useState(0);

  const paymentMethods = [
    { value: 'cash', label: 'Efectivo', icon: 'Banknote' },
    { value: 'card', label: 'Tarjeta', icon: 'CreditCard' },
    { value: 'transfer', label: 'Transferencia', icon: 'Smartphone' },
    { value: 'mixed', label: 'Mixto', icon: 'Wallet' }
  ];

  const quickCashAmounts = [
    { amount: total, label: 'Exacto' },
    { amount: Math.ceil(total / 10) * 10, label: `$${Math.ceil(total / 10) * 10}` },
    { amount: Math.ceil(total / 50) * 50, label: `$${Math.ceil(total / 50) * 50}` },
    { amount: Math.ceil(total / 100) * 100, label: `$${Math.ceil(total / 100) * 100}` }
  ];

  useEffect(() => {
    if (paymentMethod === 'cash' && cashReceived) {
      const received = parseFloat(cashReceived) || 0;
      setChange(Math.max(0, received - total));
    } else {
      setChange(0);
    }
  }, [cashReceived, total, paymentMethod]);

  const handleQuickCash = (amount) => {
    setCashReceived(amount?.toString());
  };

  const handlePaymentComplete = () => {
    const paymentData = {
      method: paymentMethod,
      total: total,
      cashReceived: paymentMethod === 'cash' ? parseFloat(cashReceived) : total,
      change: change,
      customerEmail: sendReceipt ? customerEmail : null,
      timestamp: new Date()?.toISOString()
    };
    
    onPaymentComplete(paymentData);
  };

  const isPaymentValid = () => {
    if (paymentMethod === 'cash') {
      const received = parseFloat(cashReceived) || 0;
      return received >= total;
    }
    if (sendReceipt && !customerEmail) {
      return false;
    }
    return true;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      {/* Payment Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Método de Pago</h3>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Total a pagar</p>
          <p className="text-2xl font-bold text-primary">${total?.toFixed(2)}</p>
        </div>
      </div>
      {/* Payment Method Selection */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {paymentMethods?.map((method) => (
          <Button
            key={method?.value}
            variant={paymentMethod === method?.value ? 'default' : 'outline'}
            onClick={() => setPaymentMethod(method?.value)}
            className="h-12 justify-start"
            iconName={method?.icon}
            iconPosition="left"
          >
            {method?.label}
          </Button>
        ))}
      </div>
      {/* Cash Payment Details */}
      {paymentMethod === 'cash' && (
        <div className="space-y-4 mb-4">
          <Input
            label="Efectivo Recibido"
            type="number"
            placeholder="0.00"
            value={cashReceived}
            onChange={(e) => setCashReceived(e?.target?.value)}
            step="0.01"
            min="0"
          />

          {/* Quick Cash Buttons */}
          <div className="grid grid-cols-2 gap-2">
            {quickCashAmounts?.map((quick, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleQuickCash(quick?.amount)}
                disabled={quick?.amount < total && quick?.label !== 'Exacto'}
              >
                {quick?.label}
              </Button>
            ))}
          </div>

          {/* Change Display */}
          {change > 0 && (
            <div className="bg-success/10 border border-success/20 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="ArrowLeftRight" size={20} className="text-success" />
                  <span className="font-medium text-success">Cambio:</span>
                </div>
                <span className="text-xl font-bold text-success">${change?.toFixed(2)}</span>
              </div>
            </div>
          )}

          {cashReceived && parseFloat(cashReceived) < total && (
            <div className="bg-error/10 border border-error/20 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <span className="text-sm text-error">
                  Falta: ${(total - (parseFloat(cashReceived) || 0))?.toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
      {/* Card Payment Info */}
      {paymentMethod === 'card' && (
        <div className="bg-muted/30 rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-3">
            <Icon name="CreditCard" size={24} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Pago con Tarjeta</p>
              <p className="text-sm text-muted-foreground">Procesar en terminal de punto de venta</p>
            </div>
          </div>
        </div>
      )}
      {/* Transfer Payment Info */}
      {paymentMethod === 'transfer' && (
        <div className="bg-muted/30 rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-3">
            <Icon name="Smartphone" size={24} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Transferencia Bancaria</p>
              <p className="text-sm text-muted-foreground">Confirmar recepción antes de completar</p>
            </div>
          </div>
        </div>
      )}
      {/* Customer Information */}
      <div className="space-y-3 mb-4">
        <Checkbox
          label="Enviar recibo por email"
          checked={sendReceipt}
          onChange={(e) => setSendReceipt(e?.target?.checked)}
        />

        {sendReceipt && (
          <Input
            label="Email del Cliente"
            type="email"
            placeholder="cliente@ejemplo.com"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e?.target?.value)}
          />
        )}
      </div>
      {/* Complete Sale Button */}
      <Button
        variant="default"
        size="lg"
        fullWidth
        onClick={handlePaymentComplete}
        disabled={!isPaymentValid() || isProcessing}
        loading={isProcessing}
        iconName="CheckCircle"
        iconPosition="left"
        className="h-14 text-lg font-semibold"
      >
        {isProcessing ? 'Procesando...' : 'Completar Venta'}
      </Button>
      {/* Payment Summary */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Método: {paymentMethods?.find(m => m?.value === paymentMethod)?.label}</span>
          <span>{new Date()?.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentSection;