interface DropPlaceholderProps {
  isHighlighted?: boolean
}

export function DropPlaceholder({ isHighlighted = false }: DropPlaceholderProps) {
  return (
    <span
      className={`inline-flex items-center text-xs px-2.5 py-1 rounded-[20px] bg-bg-secondary text-text-secondary border border-border-tertiary transition-all duration-150 ${
        isHighlighted ? 'border-[#639922] text-[#639922] bg-[rgba(99,153,34,0.05)]' : ''
      }`}
    >
      + drop here
    </span>
  )
}
