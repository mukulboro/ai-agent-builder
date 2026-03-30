import React from 'react';
import './LayerCard.css';
import type { Layer } from '../types/agent';

interface LayerCardProps {
  layer: Layer;
  isSelected: boolean;
  onToggle: () => void;
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'reasoning': return '🧠';
    case 'personality': return '🎭';
    case 'context': return '📂';
    case 'formatting': return '📝';
    default: return '✨';
  }
};

export const LayerCard: React.FC<LayerCardProps> = ({ layer, isSelected, onToggle }) => {
  return (
    <div 
      className={`layer-card ${isSelected ? 'selected' : ''}`} 
      onClick={onToggle}
    >
      <div className="layer-card-header">
        <span className="layer-type-icon">{getTypeIcon(layer.type)}</span>
        <span className="layer-type-label">{layer.type}</span>
      </div>
      <h3 className="layer-name">{layer.name}</h3>
      <p className="layer-desc">{layer.description}</p>
    </div>
  );
};
