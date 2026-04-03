import styled from 'styled-components'

const FooterWrap = styled.footer`
  margin: 1.2rem auto 0;
  width: min(1200px, 100%);
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 0.7rem 0.25rem 0.2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.7rem;
  color: ${({ theme }) => theme.colors.mutedText};
  font-size: 0.8rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
  }
`

const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.mutedText};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.info};
  }
`

export function AppFooter() {
  return (
    <FooterWrap>
      <span>BA | AI Agent Profile Builder</span>
      <FooterLink href="/resume.pdf" target="_blank" rel="noopener noreferrer">
        View Resume
      </FooterLink>
    </FooterWrap>
  )
}
