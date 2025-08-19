import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';

const StockLevelFilter = ({ selectedLevels, onLevelChange }) => {
  const stockLevels = [
    { id: 'in-stock', label: 'En Stock', count: 245, color: 'text-success' },
    { id: 'low-stock', label: 'Stock Bajo', count: 18, color: 'text-warning' },
    { id: 'out-of-stock', label: 'Sin Stock', count: 7, color: 'text-error' }
  ];

  const handleLevelChange = (levelId, checked) => {
    if (checked) {
      onLevelChange([...selectedLevels, levelId]);
    } else {
      onLevelChange(selectedLevels?.filter(id => id !== levelId));
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">Nivel de Stock</h3>
      <div className="space-y-2">
        {stockLevels?.map(level => (
          <div key={level?.id} className="flex items-center py-2 px-2 rounded-md hover:bg-muted/50 transition-colors duration-200">
            <Checkbox
              checked={selectedLevels?.includes(level?.id)}
              onChange={(e) => handleLevelChange(level?.id, e?.target?.checked)}
              className="mr-3"
            />
            
            <div className="flex-1 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">
                {level?.label}
              </span>
              <span className={`text-xs font-medium ${level?.color}`}>
                {level?.count}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StockLevelFilter;