import { cn } from '../../utils/cn'

interface ManufacturerLogoProps {
  name: string
  logoUrl: string | null
  brandColor: string
  size?: 'sm' | 'md' | 'lg'
}

const SIZES = { sm: 'size-8 text-xs', md: 'size-10 text-sm', lg: 'size-14 text-lg' }

/** Shows the official logo when the backend provides one; otherwise a neutral brand monogram. */
export function ManufacturerLogo({ name, logoUrl, brandColor, size = 'md' }: ManufacturerLogoProps) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt=""
        className={cn('shrink-0 rounded-lg border border-border bg-white object-contain p-1', SIZES[size])}
      />
    )
  }
  // Short brand names (BYD, MG) read best in full; longer names use their initial.
  const letters = name.replace(/[^\p{L}\p{N}]/gu, '')
  const monogram = (letters.length <= 3 ? letters : letters.charAt(0)).toUpperCase()
  return (
    <span
      aria-hidden
      className={cn('inline-flex shrink-0 items-center justify-center rounded-lg font-semibold text-white', SIZES[size])}
      style={{ backgroundColor: brandColor }}
    >
      {monogram}
    </span>
  )
}
