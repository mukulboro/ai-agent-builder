import styled from 'styled-components'

interface AppHeaderProps {
  initials: string
  name: string
  portfolioUrl: string
  resumeUrl: string
}

const Wrap = styled.header`
  margin: 0 auto;
  width: min(1200px, 100%);
  min-height: 70px;
  padding: 0.5rem 1rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: linear-gradient(
    132deg,
    ${({ theme }) => theme.colors.pageTop} 0%,
    ${({ theme }) => theme.colors.pageAccent} 52%,
    ${({ theme }) => theme.colors.pageBottom} 100%
  );
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.9rem;
`

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`

const Mark = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.colors.text};
  display: grid;
  place-items: center;
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1;
  color: ${({ theme }) => theme.colors.text};
`

const Name = styled.p`
  margin: 0;
  font-size: clamp(0.9rem, 1.5vw, 1.05rem);
  line-height: 1.15;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const NavLink = styled.a`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-weight: 700;
  font-size: 0.95rem;

  &:hover {
    color: ${({ theme }) => theme.colors.info};
  }
`

const Divider = styled.span`
  color: ${({ theme }) => theme.colors.mutedText};
`

export function AppHeader({ initials, name, portfolioUrl, resumeUrl }: AppHeaderProps) {
  const nameParts = name.split(' ')
  return (
    <Wrap>
      <Brand>
        <Mark aria-hidden="true">{initials}</Mark>
        <Name>
          {nameParts[0]}
          <br />
          {nameParts.slice(1).join(' ')}
        </Name>
      </Brand>

      <Nav aria-label="Primary links">
        <NavLink href={portfolioUrl} target="_blank" rel="noopener noreferrer">
          Portfolio
        </NavLink>
        <Divider aria-hidden="true">|</Divider>
        <NavLink href={resumeUrl} target="_blank" rel="noopener noreferrer">
          Resume
        </NavLink>
      </Nav>
    </Wrap>
  )
}
