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
  /** Shows the value without the − / + buttons (e.g. for players who aren't the host). */
  disabled?: boolean
}

export function Stepper({ label, value, min, max, decreaseLabel, increaseLabel, onChange, format, disabled }: Props) {
  const shown = format ? format(value) : value
  return (
    <div className="stepper">
      <span>{label}</span>
      {disabled ? (
        <output>{shown}</output>
      ) : (
        <div className="row">
          <button onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={decreaseLabel}>
            −
          </button>
          <output>{shown}</output>
          <button onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={increaseLabel}>
            +
          </button>
        </div>
      )}
    </div>
  )
}
