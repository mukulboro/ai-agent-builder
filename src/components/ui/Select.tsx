interface Props {
  value: string;
  onChange: (val: string) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
  disabled?: boolean;
}

export function Select({ value, onChange, options, placeholder = "Select...", disabled }: Props) {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <select 
        value={value} 
        onChange={e => onChange(e.target.value)}
        disabled={disabled}
        style={{
          width: '100%',
          appearance: 'none',
          WebkitAppearance: 'none',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: '#ffffff',
          padding: '10px 12px',
          borderRadius: '8px',
          fontSize: '13px',
          outline: 'none',
          cursor: disabled ? 'not-allowed' : 'pointer',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        <option value="" disabled style={{ background: '#0f111a' }}>{placeholder}</option>
        {options.map(o => (
          <option key={o.value} value={o.value} style={{ background: '#0f111a' }}>{o.label}</option>
        ))}
      </select>
      <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>
        ▼
      </div>
    </div>
  );
}
