import React, { useState, useCallback, useMemo } from 'react';
import { 
  DndContext, 
  DragOverlay, 
  PointerSensor, 
  useSensor, 
  useSensors, 
  type DragStartEvent, 
  type DragEndEvent 
} from '@dnd-kit/core';
import DraggableCard from './DraggableCard';
import DropZone from './DropZone';
import { useToast } from '../hooks/useToast';
import type { DragItem } from '../types';
import './InteractiveCV.css';

interface GuessableItem {
  id: string;
  label: string;
  category: 'trait' | 'skill' | 'project';
  isReal: boolean;
  description: string;
  icon: string;
}

const CV_DATA: GuessableItem[] = [
  // Traits
  { id: 'trait-solver', label: 'Problem solver', category: 'trait', isReal: true, description: "I love tackling complex challenges with creative solutions.", icon: '🧩' },
  { id: 'trait-team', label: 'Team Player', category: 'trait', isReal: true, description: "Collaboration is at the heart of everything I build.", icon: '🤝' },
  { id: 'trait-adaptable', label: 'Adaptable', category: 'trait', isReal: true, description: "I thrive in fast-paced environments and learn new tech quickly.", icon: '🦎' },
  { id: 'trait-perspective', label: 'Different perspective thinking', category: 'trait', isReal: true, description: "I bring unique viewpoints to architectural and design discussions.", icon: '💡' },
  { id: 'trait-micro', label: 'Micromanagement', category: 'trait', isReal: false, description: "I believe in autonomy and trust, not hovering over shoulders!", icon: '🔍' },
  
  // Skills
  { id: 'skill-react', label: 'React', category: 'skill', isReal: true, description: "Building interactive and dynamic UIs is my specialty.", icon: '⚛️' },
  { id: 'skill-nextjs', label: 'Next.js', category: 'skill', isReal: true, description: "My preferred framework for performant, SEO-friendly apps.", icon: '⏭️' },
  { id: 'skill-js', label: 'JavaScript', category: 'skill', isReal: true, description: "The foundation of all my web development work.", icon: '🟨' },
  { id: 'skill-ts', label: 'TypeScript', category: 'skill', isReal: true, description: "Ensuring type safety and maintainability in all my projects.", icon: '📘' },
  { id: 'skill-tailwind', label: 'Tailwind CSS', category: 'skill', isReal: true, description: "Rapid styling for modern, beautiful interfaces.", icon: '🎨' },
  { id: 'skill-java', label: 'Java', category: 'skill', isReal: false, description: "I know it, but I specialize in the JavaScript ecosystem now.", icon: '☕' },
  { id: 'skill-php', label: 'PHP', category: 'skill', isReal: false, description: "A bit of a throwback for me; I prefer modern Node/JS stacks.", icon: '🐘' },
  
  // Projects
  { id: 'project-room', label: 'Meeting Room Booking System', category: 'project', isReal: true, description: "A full-stack solution for managing office spaces efficiently.", icon: '📅' },
  { id: 'project-movies', label: 'ETC Movies Streaming App', category: 'project', isReal: true, description: "Building high-performance video delivery and search interfaces.", icon: '🎬' },
  { id: 'project-attendance', label: 'Attendance Tracker', category: 'project', isReal: true, description: "Real-time tracking and reporting for organizational management.", icon: '📋' },
  { id: 'project-flying', label: 'Flying Taxi App', category: 'project', isReal: false, description: "Sounds futuristic! But not something I've built... yet.", icon: '🚁' },
];

const SUCCESS_TRANSITIONS = [
  "Yes, I am good at this!",
  "Great guess! This is a core part of my profile.",
  "Exactly! I have a lot of experience in this area.",
  "You found it! This is one of my key strengths.",
  "Spot on! I'm very passionate about this."
];

const InteractiveCV: React.FC = () => {
  const { showToast } = useToast();
  const [activeDragItem, setActiveDragItem] = useState<DragItem | null>(null);
  
  // Visibility State
  const [isGameVisible, setIsGameVisible] = useState(false);
  
  // States for guessed items
  const [guessedTraits, setGuessedTraits] = useState<string[]>([]);
  const [guessedSkills, setGuessedSkills] = useState<string[]>([]);
  const [guessedProjects, setGuessedProjects] = useState<string[]>([]);
  
  const [lastFeedback, setLastFeedback] = useState<{ text: string, isSuccess: boolean } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event;
    const item = active.data.current as DragItem;
    setActiveDragItem(item);
  }, []);

  /**
   * Universal logic for checking an item (via Drag or Click)
   */
  const processGuess = useCallback((itemId: string, itemCategory: string, dropZoneId?: string) => {
    // 1. Validation: Correct zone (if provided via drag)
    if (dropZoneId) {
      const zoneName = dropZoneId.replace('zone-', '');
      if (itemCategory !== zoneName) {
        showToast(`Cannot drop a ${itemCategory} into the ${zoneName} zone!`, 'error');
        setLastFeedback({ 
          text: `❌ Error: This item belongs in the ${itemCategory} section!`, 
          isSuccess: false 
        });
        return;
      }
    }

    // 2. Real vs Decoy?
    const cvItem = CV_DATA.find(x => x.id === itemId);
    if (cvItem) {
      if (cvItem.isReal) {
        // Success
        const randomMsg = SUCCESS_TRANSITIONS[Math.floor(Math.random() * SUCCESS_TRANSITIONS.length)];
        setLastFeedback({ text: `🌟 ${randomMsg} ${cvItem.description}`, isSuccess: true });
        
        if (cvItem.category === 'trait') {
          setGuessedTraits(prev => prev.includes(cvItem.id) ? prev : [...prev, cvItem.id]);
        } else if (cvItem.category === 'skill') {
          setGuessedSkills(prev => prev.includes(cvItem.id) ? prev : [...prev, cvItem.id]);
        } else if (cvItem.category === 'project') {
          setGuessedProjects(prev => prev.includes(cvItem.id) ? prev : [...prev, cvItem.id]);
        }
        showToast(`Correct Guess: ${cvItem.label}!`);
      } else {
        // Decoy
        setLastFeedback({ text: `❌ Not quite! ${cvItem.description}`, isSuccess: false });
        showToast(`${cvItem.label} is not in my core profile.`, 'error');
      }
    }
  }, [showToast]);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    setActiveDragItem(null);
    const { active, over } = event;
    if (!over) return;
    
    const item = active.data.current as any;
    processGuess(active.id as string, item.category, over.id as string);
  }, [processGuess]);

  const handleDragCancel = useCallback(() => setActiveDragItem(null), []);

  const handleResetGame = useCallback(() => {
    setGuessedTraits([]);
    setGuessedSkills([]);
    setGuessedProjects([]);
    setLastFeedback(null);
    showToast('Challenge restarted!');
  }, [showToast]);

  // Filter items for library lists
  const traitPool = useMemo(() => CV_DATA.filter(i => i.category === 'trait'), []);
  const skillPool = useMemo(() => CV_DATA.filter(i => i.category === 'skill'), []);
  const projectPool = useMemo(() => CV_DATA.filter(i => i.category === 'project'), []);

  const totalReal = useMemo(() => CV_DATA.filter(i => i.isReal).length, []);
  const currentFound = guessedTraits.length + guessedSkills.length + guessedProjects.length;
  const isFinished = currentFound === totalReal;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <section className="interactive-cv-section glass-panel">
        {!isGameVisible ? (
          <div className="cv-cta-card animate-in">
            <div className="cta-icon">🎯</div>
            <h3 className="cta-title">Ready for the Developer Challenge?</h3>
            <p className="cta-text">
              Think you know the developer? Can you build my core profile by guessing the right traits, skills, and projects?
            </p>
            <button className="btn btn-primary btn-lg" onClick={() => setIsGameVisible(true)}>
              Start the Challenge
            </button>
          </div>
        ) : (
          <>
            <div className="cv-header">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 className="cv-title">Build Sabin's Profile</h2>
                  <p className="cv-subtitle">Drag or click "+" to add the core items into their correct zones!</p>
                </div>
                {isGameVisible && !isFinished && (
                  <button className="btn btn-sm" onClick={handleResetGame}>Restart</button>
                )}
              </div>
            </div>

            <div className="cv-builder-layout animate-in">
              {/* Library (Left) */}
              <aside className="cv-library">
                <h3 className="cv-lib-title">Component Library</h3>
                <div className="cv-lib-sections">
                  <div className="cv-lib-group">
                    <span className="cv-lib-label">🧠 Traits</span>
                    <div className="cv-lib-items">
                      {traitPool.map(item => (
                        <DraggableCard
                          key={item.id}
                          item={{ id: item.id, type: item.category as any, label: item.label, description: 'Trait', category: 'trait' } as any}
                          accent={guessedTraits.includes(item.id) ? 'cyan' : 'purple'}
                          icon={item.icon}
                          isSelected={guessedTraits.includes(item.id)}
                          onClickAdd={(it) => processGuess(it.id, (it as any).category)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="cv-lib-group">
                    <span className="cv-lib-label">⚡ Skills</span>
                    <div className="cv-lib-items">
                      {skillPool.map(item => (
                        <DraggableCard
                          key={item.id}
                          item={{ id: item.id, type: item.category as any, label: item.label, description: 'Skill', category: 'skill' } as any}
                          accent={guessedSkills.includes(item.id) ? 'cyan' : 'green'}
                          icon={item.icon}
                          isSelected={guessedSkills.includes(item.id)}
                          onClickAdd={(it) => processGuess(it.id, (it as any).category)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="cv-lib-group">
                    <span className="cv-lib-label">🚀 Projects</span>
                    <div className="cv-lib-items">
                      {projectPool.map(item => (
                        <DraggableCard
                          key={item.id}
                          item={{ id: item.id, type: item.category as any, label: item.label, description: 'Project', category: 'project' } as any}
                          accent={guessedProjects.includes(item.id) ? 'cyan' : 'orange'}
                          icon={item.icon}
                          isSelected={guessedProjects.includes(item.id)}
                          onClickAdd={(it) => processGuess(it.id, (it as any).category)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Canvas (Right) */}
              <div className="cv-canvas">
                <div className="cv-canvas-zones">
                  <DropZone
                    id="zone-trait"
                    label={`Traits (${guessedTraits.length})`}
                    icon="🧠"
                    accepts="trait"
                    isEmpty={guessedTraits.length === 0}
                    emptyText="Drop real traits here"
                  >
                    {guessedTraits.map(id => {
                      const item = traitPool.find(x => x.id === id);
                      return item ? (
                        <div key={id} className="selected-chip" data-accent="cyan">
                          <span>{item.icon}</span> <span>{item.label}</span>
                        </div>
                      ) : null;
                    })}
                  </DropZone>

                  <DropZone
                    id="zone-skill"
                    label={`Technical Skills (${guessedSkills.length})`}
                    icon="⚡"
                    accepts="skill"
                    isEmpty={guessedSkills.length === 0}
                    emptyText="Drop core skills here"
                  >
                    {guessedSkills.map(id => {
                      const item = skillPool.find(x => x.id === id);
                      return item ? (
                        <div key={id} className="selected-chip" data-accent="cyan">
                          <span>{item.icon}</span> <span>{item.label}</span>
                        </div>
                      ) : null;
                    })}
                  </DropZone>

                  <DropZone
                    id="zone-project"
                    label={`Key Projects (${guessedProjects.length})`}
                    icon="🚀"
                    accepts="project"
                    isEmpty={guessedProjects.length === 0}
                    emptyText="Drop actual projects here"
                  >
                    {guessedProjects.map(id => {
                      const item = projectPool.find(x => x.id === id);
                      return item ? (
                        <div key={id} className="selected-chip" data-accent="cyan">
                          <span>{item.icon}</span> <span>{item.label}</span>
                        </div>
                      ) : null;
                    })}
                  </DropZone>
                </div>

                <div className="cv-builder-footer">
                  {lastFeedback && (
                    <div className={`cv-feedback ${lastFeedback.isSuccess ? 'success' : 'failure'}`}>
                      {lastFeedback.text}
                    </div>
                  )}
                  
                  <div className="cv-progress">
                    <div className="progress-text">
                      CV Builder Progress: {currentFound} / {totalReal} items found
                    </div>
                    <div className="progress-bar-bg">
                      <div 
                        className="progress-bar-fill" 
                        style={{ width: `${(currentFound / totalReal) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {isFinished && (
              <div className="cv-success-banner animate-in">
                <div>
                  🎉 Perfect Match! You've successfully built my current profile. I'd love to chat more about how we can work together!
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
                  <a href="/Sabin_Manandhar-CV.pdf" download className="btn btn-sm btn-primary">
                    <span className="btn-icon">📥</span> Download CV
                  </a>
                  <button className="btn btn-sm" onClick={handleResetGame}>
                    Restart Challenge
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      <DragOverlay dropAnimation={null}>
        {activeDragItem ? (
          <div className="drag-overlay-card">
            <div className="card-icon" data-accent="cyan">
              {CV_DATA.find(s => s.id === activeDragItem.id)?.icon || '✨'}
            </div>
            <div className="card-info">
              <span className="card-name">{activeDragItem.label}</span>
            </div>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default InteractiveCV;
