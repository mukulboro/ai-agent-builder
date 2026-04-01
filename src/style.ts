const GLOBAL_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:        #0a0a0f;
  --surface:   #12121a;
  --surface2:  #1a1a26;
  --surface3:  #22223a;
  --border:    rgba(255,255,255,0.07);
  --border-hi: rgba(255,255,255,0.14);
  --accent:    #7c6af7;
  --rose:      #f76a8a;
  --mint:      #6af7c8;
  --text:      #e8e8f0;
  --muted:     #6b6b85;
  --font-head: 'Syne', sans-serif;
  --font-mono: 'DM Mono', monospace;
  --r-sm: 6px;
  --r-md: 10px;
  --r-lg: 16px;
}

html, body, #root { height: 100%; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-mono);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

button {
  font-family: var(--font-mono);
  cursor: pointer;
  border: none;
  outline: none;
  background: none;
}
button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 4px;
}

input {
  font-family: var(--font-mono);
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
}
input:focus-visible { outline: none; }

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--surface3); border-radius: 3px; }

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(5px); }
  to   { opacity: 1; transform: translateY(0); }
}

.anim-in { animation: fadeSlideIn 0.18s ease both; }
`;

export default GLOBAL_STYLES;
