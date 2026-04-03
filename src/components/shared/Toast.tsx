import styled, { css } from 'styled-components'
import { Button } from './Button'

type ToastVariant = 'success' | 'error' | 'info'

interface ToastProps {
  message: string
  variant?: ToastVariant
  onClose: () => void
}

const variantStyles = {
  success: css`
    border-color: ${({ theme }) => theme.colors.success};
    background: rgba(43, 122, 75, 0.12);
  `,
  error: css`
    border-color: ${({ theme }) => theme.colors.danger};
    background: rgba(185, 52, 52, 0.12);
  `,
  info: css`
    border-color: ${({ theme }) => theme.colors.info};
    background: rgba(57, 86, 207, 0.12);
  `,
}

const Wrapper = styled.aside<{ $variant: ToastVariant }>`
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  z-index: 80;
  max-width: 420px;
  border: 1px solid;
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 0.75rem;
  box-shadow: ${({ theme }) => theme.shadow.md};
  background: ${({ theme }) => theme.colors.panelSolid};
  display: grid;
  gap: 0.6rem;
  ${({ $variant }) => variantStyles[$variant]}
`

const Message = styled.p`
  margin: 0;
  font-size: 0.9rem;
`

const ActionRow = styled.div`
  display: flex;
  justify-content: flex-end;
`

export function Toast({ message, variant = 'info', onClose }: ToastProps) {
  return (
    <Wrapper $variant={variant} role={variant === 'error' ? 'alert' : 'status'}>
      <Message>{message}</Message>
      <ActionRow>
        <Button type="button" $variant="neutral" onClick={onClose}>
          Dismiss
        </Button>
      </ActionRow>
    </Wrapper>
  )
}
