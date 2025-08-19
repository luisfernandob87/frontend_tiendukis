import React, { useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SaleConfirmation = ({ saleData, onNewSale, onPrintReceipt }) => {
  const { items, payment, saleId, timestamp } = saleData;

  useEffect(() => {
    // Auto-hide confirmation after 5 seconds
    const timer = setTimeout(() => {
      onNewSale();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onNewSale]);

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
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

  const { date, time } = formatDateTime(timestamp);

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-modal max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Success Header */}
        <div className="text-center p-6 border-b border-border">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">¡Venta Completada!</h2>
          <p className="text-muted-foreground">La transacción se ha procesado exitosamente</p>
        </div>

        {/* Sale Details */}
        <div className="p-6 space-y-4">
          {/* Sale Info */}
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Ticket #</p>
                <p className="font-semibold text-foreground">{saleId}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Fecha</p>
                <p className="font-semibold text-foreground">{date}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Hora</p>
                <p className="font-semibold text-foreground">{time}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Método</p>
                <p className="font-semibold text-foreground capitalize">{payment?.method}</p>
              </div>
            </div>
          </div>

          {/* Items Summary */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Productos Vendidos</h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {items?.map((item) => (
                <div key={item?.id} className="flex justify-between items-center text-sm">
                  <div className="flex-1">
                    <p className="font-medium text-foreground truncate">{item?.name}</p>
                    <p className="text-muted-foreground">{item?.quantity} × ${item?.price?.toFixed(2)}</p>
                  </div>
                  <p className="font-semibold text-foreground">
                    ${(item?.quantity * item?.price)?.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total:</span>
                <span className="font-semibold text-foreground">${payment?.total?.toFixed(2)}</span>
              </div>
              
              {payment?.method === 'cash' && (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Recibido:</span>
                    <span className="font-semibold text-foreground">${payment?.cashReceived?.toFixed(2)}</span>
                  </div>
                  {payment?.change > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Cambio:</span>
                      <span className="font-semibold text-success">${payment?.change?.toFixed(2)}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Customer Email */}
          {payment?.customerEmail && (
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="Mail" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Recibo enviado a:</span>
              <span className="font-medium text-foreground">{payment?.customerEmail}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="p-6 border-t border-border space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              iconName="Printer"
              iconPosition="left"
              onClick={onPrintReceipt}
            >
              Imprimir
            </Button>
            <Button
              variant="outline"
              iconName="Share"
              iconPosition="left"
            >
              Compartir
            </Button>
          </div>
          
          <Button
            variant="default"
            fullWidth
            iconName="Plus"
            iconPosition="left"
            onClick={onNewSale}
            className="h-12"
          >
            Nueva Venta
          </Button>
        </div>

        {/* Auto-close indicator */}
        <div className="px-6 pb-4">
          <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Clock" size={12} />
            <span>Se cerrará automáticamente en 5 segundos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SaleConfirmation;