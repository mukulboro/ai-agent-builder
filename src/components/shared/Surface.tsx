import styled from 'styled-components'

export const Surface = styled.section`
  background: ${({ theme }) => theme.colors.panel};
  backdrop-filter: blur(8px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 1rem;
`

export const SectionTitle = styled.h2`
  margin: 0;
  font-size: 1.1rem;
`

export const SectionHint = styled.p`
  margin: 0.35rem 0 0;
  color: ${({ theme }) => theme.colors.mutedText};
  font-size: 0.92rem;
`
