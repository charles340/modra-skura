import { photoSizes, type PhotoId } from '@/config/photos';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

type Props = {
  id: PhotoId;
  alt: string;
  // How wide the photo is shown, e.g. "(min-width: 768px) 50vw, 100vw".
  // The browser uses it to pick the smallest file that still looks sharp.
  sizes: string;
  // Set on the one photo at the top of a page so it loads first
  priority?: boolean;
  className?: string;
};

export function Photo({ id, alt, sizes, priority = false, className }: Props) {
  const { width, height, widths } = photoSizes[id];
  const srcSet = (format: 'avif' | 'webp') =>
    widths.map((w) => `${basePath}/photos/${id}-${w}.${format} ${w}w`).join(', ');
  const fallback = widths[Math.min(1, widths.length - 1)];

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        src={`${basePath}/photos/${id}-${fallback}.webp`}
        srcSet={srcSet('webp')}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
