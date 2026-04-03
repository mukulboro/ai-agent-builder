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

  body {
    font-family: 'Manrope', 'Segoe UI', sans-serif;
    color: ${({ theme }) => theme.colors.text};
    background: linear-gradient(145deg, ${({ theme }) => theme.colors.pageTop}, ${({ theme }) => theme.colors.pageBottom});
    background-attachment: fixed;
  }

  button,
  input {
    font-family: inherit;
  }
`
