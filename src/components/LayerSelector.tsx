import React from 'react';
import './LayerSelector.css';
import type { Layer } from '../types/agent';
import { LayerCard } from './LayerCard';

interface LayerSelectorProps {
  layers: Layer[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

export const LayerSelector: React.FC<LayerSelectorProps> = ({ 
  layers, 
  selectedIds, 
  onToggle 
}) => {
  return (
    <div className="layer-selector">
      <div className="layer-grid">
        {layers.map(layer => (
          <LayerCard 
            key={layer.id} 
            layer={layer} 
            isSelected={selectedIds.includes(layer.id)} 
            onToggle={() => onToggle(layer.id)}
          />
        ))}
      </div>
    </div>
  );
};
