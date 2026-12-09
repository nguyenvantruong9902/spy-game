const COLORS = ['#ff7eb3', '#ffc94d', '#7cc6fe', '#43c79a', '#a77bff', '#ff8a6b']

/** A burst of falling paper confetti (CSS only). */
export function Confetti() {
  return (
    <div className="confetti" aria-hidden>
      {Array.from({ length: 40 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: COLORS[i % COLORS.length],
            animationDelay: `${(i % 10) * 0.07}s`,
            animationDuration: `${1.8 + (i % 5) * 0.25}s`,
            transform: `rotate(${(i * 53) % 360}deg)`,
          }}
        />
      ))}
    </div>
  )
}
