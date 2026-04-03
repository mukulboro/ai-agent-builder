import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Sora:wght@500;700&display=swap');

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    margin: 0;
    min-height: 100%;
  }

  #root {
    position: relative;
    z-index: 1;
  }

  @keyframes ambientFloat {
    0% {
      transform: translate3d(0, 0, 0) scale(1);
    }
    50% {
      transform: translate3d(-10px, -18px, 0) scale(1.04);
    }
    100% {
      transform: translate3d(0, 0, 0) scale(1);
    }
  }

  body {
    font-family: 'Manrope', 'Segoe UI', sans-serif;
    color: ${({ theme }) => theme.colors.text};
    background:
      radial-gradient(1100px 520px at -8% -10%, ${({ theme }) => theme.colors.auraSun}, transparent 70%),
      radial-gradient(900px 470px at 108% 10%, ${({ theme }) => theme.colors.auraSky}, transparent 68%),
      radial-gradient(850px 500px at 45% 112%, ${({ theme }) => theme.colors.auraSea}, transparent 66%),
      linear-gradient(
        138deg,
        ${({ theme }) => theme.colors.pageTop} 0%,
        ${({ theme }) => theme.colors.pageAccent} 48%,
        ${({ theme }) => theme.colors.pageBottom} 100%
      );
    background-attachment: fixed;
    overflow-x: hidden;
    position: relative;
  }

  body::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    opacity: 0.12;
    background-image: radial-gradient(circle at 1px 1px, rgba(17, 38, 61, 0.08) 1px, transparent 0);
    background-size: 30px 30px;
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.55), transparent 82%);
  }

  body::after {
    content: '';
    position: fixed;
    right: -16vw;
    bottom: -20vw;
    width: 54vw;
    height: 54vw;
    max-width: 640px;
    max-height: 640px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    opacity: 0.45;
    filter: blur(26px);
    background: radial-gradient(
      circle at 35% 35%,
      rgba(255, 255, 255, 0.85),
      rgba(255, 255, 255, 0)
    );
    animation: ambientFloat 16s ease-in-out infinite;
  }

  button,
  input {
    font-family: inherit;
  }

  :focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.info};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }

    body::after {
      animation: none;
    }
  }
`
