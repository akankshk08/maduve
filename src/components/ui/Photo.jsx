import { asset } from '../../lib/assets.js'

/** Sizes generated next to each photo in public/assets (see README → "Replacing photos"). */
const SMALL_WIDTH = {
  'couple-villa': 960,
}
const FULL_WIDTH = {
  'couple-villa': 1672,
}

/**
 * Responsive photograph from /public/assets. Serves a small version to phones
 * and the full-resolution file to large screens.
 */
export default function Photo({
  name,
  alt,
  sizes = '100vw',
  focus = '50% 50%',
  priority = false,
  className = '',
  ...rest
}) {
  const small = SMALL_WIDTH[name] ?? 640
  const full = FULL_WIDTH[name] ?? 1024
  const portrait = !FULL_WIDTH[name]
  return (
    <img
      className={className}
      src={asset(`assets/${name}.webp`)}
      srcSet={`${asset(`assets/${name}-${small}.webp`)} ${small}w, ${asset(`assets/${name}.webp`)} ${full}w`}
      sizes={sizes}
      alt={alt}
      width={full}
      height={portrait ? 1536 : 941}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ objectPosition: focus }}
      {...rest}
    />
  )
}
