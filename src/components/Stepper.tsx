interface Props {
  label: string
  value: number
  min: number
  max: number
  decreaseLabel: string
  increaseLabel: string
  onChange: (value: number) => void
  /** Custom display for a value, e.g. 0 → "∞". */
  format?: (value: number) => string
}

export function Stepper({ label, value, min, max, decreaseLabel, increaseLabel, onChange, format }: Props) {
  return (
    <div className="stepper">
      <span>{label}</span>
      <div className="row">
        <button onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={decreaseLabel}>
          −
        </button>
        <output>{format ? format(value) : value}</output>
        <button onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={increaseLabel}>
          +
        </button>
      </div>
    </div>
  )
}
