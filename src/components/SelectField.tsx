import { useState, useRef, useEffect } from 'react'

interface SelectFieldProps {
  id: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  options: Array<{ id: string; name: string; extra?: string }>
  placeholder?: string
  selectedItems?: string[]
  isMultiSelect?: boolean
  onRemoveItem?: (itemId: string) => void
}

export function SelectField({ 
  id, 
  label, 
  value, 
  onChange, 
  options, 
  placeholder, 
  selectedItems = [], 
  isMultiSelect = false,
  onRemoveItem
}: SelectFieldProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const filteredOptions = options.filter((opt) => !selectedItems.includes(opt.id))
  const selectedOption = filteredOptions.find((opt) => opt.id === value)
  
  // Get the full option objects for selected items
  const selectedOptionObjects = selectedItems
    .map((itemId) => options.find((opt) => opt.id === itemId))
    .filter(Boolean)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (optionId: string) => {
    const mockEvent = {
      target: { value: optionId },
    } as React.ChangeEvent<HTMLSelectElement>
    onChange(mockEvent)
    setIsOpen(false)
  }

  if (isMultiSelect) {
    return (
      <div className="flex flex-col gap-3">
        <label htmlFor={id} className="block font-semibold text-gray-700 text-sm">
          {label}
        </label>
        
        {/* Selected Items as Tags */}
        {selectedOptionObjects.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selectedOptionObjects.map((opt) => (
              <div
                key={opt?.id}
                className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg border border-blue-300 font-medium text-sm"
              >
                <span>
                  {opt?.name}
                  {opt?.extra && ` (${opt.extra})`}
                </span>
                <button
                  onClick={() => onRemoveItem?.(opt?.id || '')}
                  className="text-blue-600 hover:text-blue-900 font-bold text-lg leading-none cursor-pointer"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Dropdown Button */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-left font-medium text-gray-600 hover:border-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all flex justify-between items-center"
          >
            <span>{placeholder || '-- Select an option --'}</span>
            <span className={`text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
          </button>

          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-blue-400 rounded-lg shadow-lg z-50 overflow-hidden">
              <div className="max-h-72 overflow-y-auto">
                {filteredOptions.length === 0 ? (
                  <div className="px-4 py-3 text-center text-gray-500 font-medium">
                    All items selected
                  </div>
                ) : (
                  filteredOptions.map((opt, index) => (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(opt.id)}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className={`w-full px-4 py-3 text-left transition-all font-medium border-b border-gray-100 last:border-b-0 flex justify-between items-center 
                        ${hoveredIndex === index 
                          ? 'bg-blue-100 text-blue-900' 
                          : 'text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                      <span>{opt.name}</span>
                      {opt.extra && (
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${
                          hoveredIndex === index 
                            ? 'bg-blue-200 text-blue-800' 
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {opt.extra}
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="block font-semibold text-gray-700 text-sm">
        {label}
      </label>
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-left font-medium text-gray-700 hover:border-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all flex justify-between items-center"
        >
          <span className={selectedOption ? 'text-gray-900' : 'text-gray-500'}>
            {selectedOption ? `${selectedOption.name}${selectedOption.extra ? ` (${selectedOption.extra})` : ''}` : placeholder || '-- Select an option --'}
          </span>
          <span className={`text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-blue-400 rounded-lg shadow-lg z-50 overflow-hidden">
            <div className="max-h-72 overflow-y-auto">
              <button
                onClick={() => {
                  handleSelect('')
                }}
                className="w-full px-4 py-3 text-left text-gray-500 hover:bg-blue-50 transition-colors'border-b border-gray-200 font-medium"
              >
                {placeholder || '-- Clear Selection --'}
              </button>

              {filteredOptions.map((opt, index) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelect(opt.id)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`w-full px-4 py-3 text-left transition-all font-medium border-b border-gray-100 last:border-b-0 flex justify-between items-center group
                    ${value === opt.id 
                      ? 'bg-blue-500 text-white' 
                      : hoveredIndex === index 
                      ? 'bg-blue-100 text-blue-900' 
                      : 'text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  <span>{opt.name}</span>
                  {opt.extra && (
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      value === opt.id 
                        ? 'bg-blue-600 text-blue-100' 
                        : hoveredIndex === index 
                        ? 'bg-blue-200 text-blue-800' 
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {opt.extra}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
