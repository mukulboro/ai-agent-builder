import styled, { css } from 'styled-components'

type Variant = 'primary' | 'neutral' | 'danger'

interface ButtonProps {
  $variant?: Variant
}

const variantStyles = {
  primary: css`
    background: ${({ theme }) => theme.colors.accent};
    color: #fff;

    &:hover {
      background: ${({ theme }) => theme.colors.accentDark};
    }
  `,
  neutral: css`
    background: ${({ theme }) => theme.colors.panelSolid};
    border: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.text};

    &:hover {
      background: ${({ theme }) => theme.colors.dropHint};
    }
  `,
  danger: css`
    background: ${({ theme }) => theme.colors.danger};
    color: #fff;

    &:hover {
      filter: brightness(0.95);
    }
  `,
}

export const Button = styled.button<ButtonProps>`
  border: none;
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 0.58rem 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 160ms ease;
  ${({ $variant = 'primary' }) => variantStyles[$variant]}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`
