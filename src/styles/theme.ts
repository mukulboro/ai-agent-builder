export const theme = {
  colors: {
    pageTop: '#f8f5ef',
    pageAccent: '#eef4f8',
    pageBottom: '#edf6f1',
    auraSun: 'rgba(236, 191, 140, 0.22)',
    auraSky: 'rgba(136, 163, 204, 0.2)',
    auraSea: 'rgba(128, 186, 165, 0.18)',
    panel: '#fffffff0',
    panelSolid: '#ffffff',
    text: '#1c2d40',
    mutedText: '#5a6d80',
    border: '#d1deea',
    accent: '#d0794f',
    accentDark: '#b96645',
    success: '#2b7a4b',
    danger: '#b93434',
    info: '#4b6f93',
    dropHint: '#f8efe4',
  },
  shadow: {
    sm: '0 8px 20px rgba(56, 70, 117, 0.08)',
    md: '0 14px 34px rgba(56, 70, 117, 0.14)',
  },
  radius: {
    sm: '10px',
    md: '16px',
    lg: '24px',
  },
  breakpoints: {
    tablet: '960px',
  },
} as const

export type AppTheme = typeof theme
