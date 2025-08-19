import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportPanel = ({ onExport, isVisible, onToggle }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'pdf',
    reportType: 'complete',
    dateRange: 'current',
    includeCharts: true,
    includeDetails: true,
    includeSummary: true,
    email: '',
    scheduleFrequency: 'none'
  });

  const formatOptions = [
    { value: 'pdf', label: 'PDF', description: 'Documento con formato completo' },
    { value: 'excel', label: 'Excel', description: 'Hoja de cálculo editable' },
    { value: 'csv', label: 'CSV', description: 'Datos separados por comas' }
  ];

  const reportTypeOptions = [
    { value: 'complete', label: 'Reporte Completo' },
    { value: 'summary', label: 'Resumen Ejecutivo' },
    { value: 'inventory-only', label: 'Solo Inventario' },
    { value: 'sales-only', label: 'Solo Ventas' },
    { value: 'performance-only', label: 'Solo Rendimiento' }
  ];

  const dateRangeOptions = [
    { value: 'current', label: 'Período Actual' },
    { value: 'last-week', label: 'Última Semana' },
    { value: 'last-month', label: 'Último Mes' },
    { value: 'last-quarter', label: 'Último Trimestre' },
    { value: 'custom', label: 'Rango Personalizado' }
  ];

  const scheduleOptions = [
    { value: 'none', label: 'Sin Programación' },
    { value: 'daily', label: 'Diario' },
    { value: 'weekly', label: 'Semanal' },
    { value: 'monthly', label: 'Mensual' }
  ];

  const handleConfigChange = (key, value) => {
    setExportConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleExport = () => {
    onExport(exportConfig);
  };

  const getFormatIcon = (format) => {
    switch (format) {
      case 'pdf': return 'FileText';
      case 'excel': return 'FileSpreadsheet';
      case 'csv': return 'Database';
      default: return 'Download';
    }
  };

  const getEstimatedSize = () => {
    let baseSize = 0.5; // MB
    
    if (exportConfig?.includeCharts) baseSize += 1.2;
    if (exportConfig?.includeDetails) baseSize += 2.0;
    if (exportConfig?.format === 'pdf') baseSize *= 1.5;
    if (exportConfig?.reportType === 'complete') baseSize *= 2;
    
    return baseSize?.toFixed(1);
  };

  if (!isVisible) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={onToggle}
          className="rounded-full shadow-lg"
          iconName="Download"
          size="lg"
        >
          Exportar
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="Download" size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Exportar Reporte</h3>
              <p className="text-sm text-muted-foreground">
                Configura y descarga tu reporte personalizado
              </p>
            </div>
          </div>
          
          <Button variant="ghost" size="icon" onClick={onToggle}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Format Selection */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Formato de Exportación</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {formatOptions?.map((format) => (
                <div
                  key={format?.value}
                  className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                    exportConfig?.format === format?.value
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                  onClick={() => handleConfigChange('format', format?.value)}
                >
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={getFormatIcon(format?.value)} 
                      size={20} 
                      className={exportConfig?.format === format?.value ? 'text-primary' : 'text-muted-foreground'}
                    />
                    <div>
                      <div className="text-sm font-medium text-foreground">{format?.label}</div>
                      <div className="text-xs text-muted-foreground">{format?.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Report Configuration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Select
                label="Tipo de Reporte"
                options={reportTypeOptions}
                value={exportConfig?.reportType}
                onChange={(value) => handleConfigChange('reportType', value)}
                className="mb-4"
              />
              
              <Select
                label="Rango de Fechas"
                options={dateRangeOptions}
                value={exportConfig?.dateRange}
                onChange={(value) => handleConfigChange('dateRange', value)}
              />
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">Contenido a Incluir</h4>
              
              <Checkbox
                label="Incluir gráficos y visualizaciones"
                checked={exportConfig?.includeCharts}
                onChange={(e) => handleConfigChange('includeCharts', e?.target?.checked)}
              />
              
              <Checkbox
                label="Incluir detalles de productos"
                checked={exportConfig?.includeDetails}
                onChange={(e) => handleConfigChange('includeDetails', e?.target?.checked)}
              />
              
              <Checkbox
                label="Incluir resumen ejecutivo"
                checked={exportConfig?.includeSummary}
                onChange={(e) => handleConfigChange('includeSummary', e?.target?.checked)}
              />
            </div>
          </div>

          {/* Scheduled Reports */}
          <div className="border-t border-border pt-6">
            <h4 className="text-sm font-semibold text-foreground mb-4">Reportes Programados</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Frecuencia"
                options={scheduleOptions}
                value={exportConfig?.scheduleFrequency}
                onChange={(value) => handleConfigChange('scheduleFrequency', value)}
              />
              
              {exportConfig?.scheduleFrequency !== 'none' && (
                <Input
                  label="Email de Entrega"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={exportConfig?.email}
                  onChange={(e) => handleConfigChange('email', e?.target?.value)}
                />
              )}
            </div>

            {exportConfig?.scheduleFrequency !== 'none' && (
              <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Icon name="Info" size={16} className="text-primary mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium text-foreground">Reporte Programado</div>
                    <div className="text-muted-foreground">
                      Se enviará automáticamente cada {
                        exportConfig?.scheduleFrequency === 'daily' ? 'día' :
                        exportConfig?.scheduleFrequency === 'weekly'? 'semana' : 'mes'
                      } al email especificado.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Export Preview */}
          <div className="border-t border-border pt-6">
            <h4 className="text-sm font-semibold text-foreground mb-4">Vista Previa de Exportación</h4>
            
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Formato</div>
                  <div className="font-medium text-foreground uppercase">{exportConfig?.format}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Tipo</div>
                  <div className="font-medium text-foreground">
                    {reportTypeOptions?.find(opt => opt?.value === exportConfig?.reportType)?.label}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Tamaño Est.</div>
                  <div className="font-medium text-foreground">{getEstimatedSize()} MB</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Páginas Est.</div>
                  <div className="font-medium text-foreground">
                    {exportConfig?.reportType === 'complete' ? '15-20' : 
                     exportConfig?.reportType === 'summary' ? '3-5' : '8-12'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm text-muted-foreground">
            El reporte se generará con los filtros actuales aplicados
          </div>
          
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onToggle}>
              Cancelar
            </Button>
            <Button onClick={handleExport} iconName="Download" iconPosition="left">
              Exportar Reporte
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;