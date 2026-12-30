export interface RankedBarItem {
  key: string
  label: string
  value: number
}

interface RankedBarListProps {
  items: RankedBarItem[]
  /** Denominator for bar length, e.g. total models. Defaults to the largest value. */
  max?: number
  formatValue: (value: number) => string
  /** Accessible description of what each value represents. */
  valueLabel: (item: RankedBarItem) => string
}

/**
 * Ranked horizontal bars in a single hue (one bar per row, name + bar + figure).
 * Figures are printed beside every bar, so the list doubles as its own table view.
 */
export function RankedBarList({ items, max, formatValue, valueLabel }: RankedBarListProps) {
  const denominator = Math.max(max ?? 0, ...items.map((i) => i.value), 1)
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.key} className="grid grid-cols-[minmax(6rem,9rem)_1fr_auto] items-center gap-3 text-sm" title={valueLabel(item)}>
          <span className="truncate text-fg">{item.label}</span>
          <span className="h-2 overflow-hidden rounded-full bg-bar-track" aria-hidden>
            <span
              className="block h-full rounded-full bg-bar transition-[width] duration-500"
              style={{ width: `${(item.value / denominator) * 100}%` }}
            />
          </span>
          <span className="min-w-8 text-end font-medium text-fg tabular-nums">
            <span className="sr-only">{valueLabel(item)}</span>
            <span aria-hidden>{formatValue(item.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
