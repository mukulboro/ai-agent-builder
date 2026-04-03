import styled from 'styled-components'
import { Button } from './Button'

type PopConfirmPosition = 'top-right' | 'center'
type ConfirmButtonVariant = 'primary' | 'neutral' | 'danger'

interface PopConfirmDialogProps {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  showCancel?: boolean
  confirmVariant?: ConfirmButtonVariant
  position?: PopConfirmPosition
  onConfirm: () => void
  onCancel: () => void
}

const FloatingLayer = styled.div<{ $position: PopConfirmPosition }>`
  position: fixed;
  z-index: 90;
  pointer-events: none;

  ${({ $position }) =>
    $position === 'center'
      ? `
    inset: 0;
    display: grid;
    place-items: center;
    padding: 1rem;
  `
      : `
    top: 1rem;
    right: 1rem;
  `}
`

const Dialog = styled.div`
  width: min(360px, calc(100vw - 2rem));
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.panelSolid};
  padding: 0.9rem;
  box-shadow: ${({ theme }) => theme.shadow.md};
  display: grid;
  gap: 0.65rem;
  pointer-events: auto;
`

const Title = styled.h3`
  margin: 0;
`

const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.mutedText};
`

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.55rem;
`

export function PopConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  showCancel = true,
  confirmVariant = 'danger',
  position = 'top-right',
  onConfirm,
  onCancel,
}: PopConfirmDialogProps) {
  if (!open) {
    return null
  }

  return (
    <FloatingLayer $position={position} role="presentation">
      <Dialog
        role={showCancel ? 'alertdialog' : 'dialog'}
        aria-labelledby="popconfirm-title"
        aria-describedby="popconfirm-description"
      >
        <Title id="popconfirm-title">{title}</Title>
        <Description id="popconfirm-description">{description}</Description>
        <Actions>
          {showCancel && (
            <Button type="button" $variant="neutral" onClick={onCancel}>
              {cancelLabel}
            </Button>
          )}
          <Button type="button" $variant={confirmVariant} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </Actions>
      </Dialog>
    </FloatingLayer>
  )
}
