import { GlassModal } from '../toast/GlassModal';

interface DeleteAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteAgentModal({ isOpen, onClose, onConfirm }: DeleteAgentModalProps) {
  return (
    <GlassModal 
      title="Confirm Deletion" 
      isOpen={isOpen} 
      onClose={onClose}
    >
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: '0 0 24px 0', lineHeight: 1.5 }}>
          Are you sure you want to permanently delete this agent? This action cannot be undone.
        </p>
        <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
          <button 
            onClick={onClose}
            style={{ 
              flex: 1,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '12px',
              borderRadius: '12px',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '13px',
              fontWeight: 600
            }}
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            style={{ 
              flex: 1,
              background: 'rgba(255,90,90,0.1)',
              border: '1px solid rgba(255,90,90,0.3)',
              padding: '12px',
              borderRadius: '12px',
              color: '#ff5a5a',
              fontSize: '13px',
              fontWeight: 700,
              boxShadow: '0 0 20px rgba(255,90,90,0.1)'
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </GlassModal>
  );
}
