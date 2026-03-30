import React from 'react';
import './SkillCard.css';
import type { Skill } from '../types/agent';

interface SkillCardProps {
  skill: Skill;
  isSelected: boolean;
  onToggle: () => void;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'information': return '🔍';
    case 'action': return '⚙️';
    case 'analysis': return '📊';
    default: return '✨';
  }
};

export const SkillCard: React.FC<SkillCardProps> = ({ skill, isSelected, onToggle }) => {
  return (
    <div 
      className={`skill-card ${isSelected ? 'selected' : ''}`} 
      onClick={onToggle}
    >
      <div className="card-header">
        <span className="skill-icon">{getCategoryIcon(skill.category)}</span>
        {isSelected && <span className="selected-check">✓</span>}
      </div>
      <h3 className="skill-name">{skill.name}</h3>
      <p className="skill-desc">{skill.description}</p>
    </div>
  );
};
