import type { SavedAgent } from '../../../helper/common.type'

export type ModalProps = {
    confirmDialog: 
    | { kind: "clear"; } 
    | { kind: "delete"; agent: SavedAgent; } 
    | null, 
    setConfirmDialog: (confirmDialog: null) => void, 
    handleClearAll: () => void, 
    handleDeleteAgent: (id: string) => void
}