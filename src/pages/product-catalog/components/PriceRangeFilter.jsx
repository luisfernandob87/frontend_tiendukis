import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input';

const PriceRangeFilter = ({ minPrice, maxPrice, onPriceChange }) => {
  const [localMin, setLocalMin] = useState(minPrice || 0);
  const [localMax, setLocalMax] = useState(maxPrice || 1000);

  useEffect(() => {
    const timer = setTimeout(() => {
      onPriceChange(localMin, localMax);
    }, 500);

    return () => clearTimeout(timer);
  }, [localMin, localMax, onPriceChange]);

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Rango de Precio</h3>
      <div className="space-y-3">
        <Input
          type="number"
          label="Precio Mínimo"
          placeholder="0"
          value={localMin}
          onChange={(e) => setLocalMin(Number(e?.target?.value) || 0)}
          className="text-sm"
        />
        
        <Input
          type="number"
          label="Precio Máximo"
          placeholder="1000"
          value={localMax}
          onChange={(e) => setLocalMax(Number(e?.target?.value) || 1000)}
          className="text-sm"
        />
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>€{localMin}</span>
        <span>-</span>
        <span>€{localMax}</span>
      </div>
    </div>
  );
};

export default PriceRangeFilter;