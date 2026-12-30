import type { BodyCategory, VehicleImage as VehicleImageData } from '../../types'
import { cn } from '../../utils/cn'

type Silhouette = 'sedan' | 'hatch' | 'suv'

const SILHOUETTE_OF: Record<BodyCategory, Silhouette> = {
  city_car: 'hatch',
  hatchback: 'hatch',
  sedan: 'sedan',
  liftback: 'sedan',
  station_wagon: 'hatch',
  coupe: 'sedan',
  crossover: 'suv',
  suv: 'suv',
  mpv: 'suv',
  pickup: 'suv',
  van: 'suv',
}

const BODY: Record<Silhouette, { body: string; glass: string }> = {
  sedan: {
    body: 'M14 74V63c0-6 4-9 14-10l44-5c16-15 30-20 46-20h30c18 0 32 8 46 19l24 5c8 2 10 6 10 12v10Z',
    glass: 'M82 48c12-11 24-15 36-15h12v15Zm54 0V33h12c12 0 24 5 34 15Z',
  },
  hatch: {
    body: 'M18 74V62c0-6 4-9 14-10l36-5c18-16 32-21 48-21h58c14 0 22 8 30 22l16 5c6 2 8 6 8 11v10Z',
    glass: 'M78 47c14-12 26-16 38-16h12v16Zm56 0V31h40c8 0 13 6 18 16Z',
  },
  suv: {
    body: 'M14 76V58c0-7 4-11 14-12l26-3c14-17 26-22 40-22h104c10 0 16 6 20 20l8 5c4 3 6 7 6 12v18Z',
    glass: 'M64 43c12-12 20-16 32-16h22v16Zm60 0V27h66c6 0 9 4 12 16Z',
  },
}

interface VehicleImageProps {
  image: VehicleImageData | null
  category: BodyCategory | null
  /** Accessible name used when no image exists. */
  label: string
  className?: string
}

/**
 * Renders the vehicle photo when available. Until the backend supplies imagery, a neutral
 * body-type silhouette is shown instead of borrowing third-party photos.
 */
export function VehicleImage({ image, category, label, className }: VehicleImageProps) {
  if (image) {
    // Manufacturer imagery is usually a transparent cut-out, so contain it on a neutral backdrop.
    return (
      <div className={cn('flex items-center justify-center bg-surface-muted', className)}>
        <img src={image.url} alt={label} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-contain p-1" />
      </div>
    )
  }
  const shape = BODY[category ? SILHOUETTE_OF[category] : 'hatch']
  return (
    <div role="img" aria-label={label} className={cn('flex items-center justify-center bg-surface-muted', className)}>
      <svg viewBox="0 0 240 96" className="w-3/4 max-w-56" aria-hidden>
        <path d={shape.body} className="fill-border-strong" />
        <path d={shape.glass} className="fill-surface-muted opacity-70" />
        {[62, 182].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={76} r={15} className="fill-subtle" />
            <circle cx={cx} cy={76} r={6} className="fill-surface-muted" />
          </g>
        ))}
      </svg>
    </div>
  )
}
