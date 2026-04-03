export const theme = {
  colors: {
    pageTop: '#f8ede3',
    pageBottom: '#f4f6ff',
    panel: '#ffffffcc',
    panelSolid: '#ffffff',
    text: '#1b1f3b',
    mutedText: '#5f6485',
    border: '#d7dbef',
    accent: '#ef7f4d',
    accentDark: '#d86736',
    success: '#2b7a4b',
    danger: '#b93434',
    info: '#3956cf',
    dropHint: '#fff4df',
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
