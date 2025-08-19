import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const CategoryFilter = ({ categories, selectedCategories, onCategoryChange }) => {
  const [expandedCategories, setExpandedCategories] = useState({});

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev?.[categoryId]
    }));
  };

  const handleCategorySelect = (categoryId, checked) => {
    if (checked) {
      onCategoryChange([...selectedCategories, categoryId]);
    } else {
      onCategoryChange(selectedCategories?.filter(id => id !== categoryId));
    }
  };

  const renderCategory = (category, level = 0) => {
    const hasChildren = category?.children && category?.children?.length > 0;
    const isExpanded = expandedCategories?.[category?.id];
    const isSelected = selectedCategories?.includes(category?.id);

    return (
      <div key={category?.id} className="mb-1">
        <div className={`flex items-center py-2 px-2 rounded-md hover:bg-muted/50 transition-colors duration-200 ${level > 0 ? 'ml-4' : ''}`}>
          {hasChildren && (
            <button
              onClick={() => toggleCategory(category?.id)}
              className="mr-2 p-1 hover:bg-muted rounded-sm transition-colors duration-200"
            >
              <Icon 
                name="ChevronRight" 
                size={14} 
                className={`text-muted-foreground transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
              />
            </button>
          )}
          
          <Checkbox
            checked={isSelected}
            onChange={(e) => handleCategorySelect(category?.id, e?.target?.checked)}
            className="mr-2"
          />
          
          <div className="flex-1 min-w-0">
            <span className="text-sm font-medium text-foreground truncate">
              {category?.name}
            </span>
            <span className="ml-2 text-xs text-muted-foreground">
              ({category?.productCount})
            </span>
          </div>
        </div>
        {hasChildren && isExpanded && (
          <div className="ml-2">
            {category?.children?.map(child => renderCategory(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground mb-3">Categorías</h3>
      <div className="max-h-64 overflow-y-auto">
        {categories?.map(category => renderCategory(category))}
      </div>
    </div>
  );
};

export default CategoryFilter;