interface SelectFieldProps {
  label: string
  value?: string
  defaultValue?: string
  onChange: (value: string) => void
  options: { label: string; value: string }[]
  placeholder?: string
}

export default function SelectField({
  label,
  value,
  defaultValue,
  onChange,
  options,
  placeholder = 'Select an option',
}: SelectFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <select
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => {
          onChange(e.target.value)
          if (!value) e.target.value = ''
        }}
        className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none focus:border-indigo-500"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}