import type { PropsWithChildren } from 'react'
import { StyleSheetManager, ThemeProvider } from 'styled-components'
import { GlobalStyles } from './GlobalStyles'
import { theme } from './theme'

export function StyledComponentsRegistry({ children }: PropsWithChildren) {
  return (
    <StyleSheetManager enableVendorPrefixes>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        {children}
      </ThemeProvider>
    </StyleSheetManager>
  )
}
