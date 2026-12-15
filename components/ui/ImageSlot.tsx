import { AVAILABLE_IMAGES } from '@/content/available-images';

interface ImageSlotProps {
  /** Exact filename in /public/images/, e.g. "hero-1-duplex.jpg" or "product-duplex.jpg" */
  filename: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  blurDataURL?: string;
}

/**
 * Fallback mapping from dedicated slot filenames to our 11 generated
 * photorealistic commercial packaging photographs when a slot's own dedicated
 * photo has not yet been uploaded to /public/images/.
 */
const SLOT_FALLBACK_PHOTO: Record<string, string> = {
  'product-duplex.jpg': 'hero-1-duplex.jpg',
  'product-corrugated.jpg': 'hero-2-corrugated.jpg',
  'product-straw-board.jpg': 'why-3.jpg',
  'product-handmade.jpg': 'hero-3-rigid.jpg',
  'product-partitions.jpg': 'why-1.jpg',
  'product-foam.jpg': 'process-diecut.jpg',
  'product-carry-bag.jpg': 'why-4.jpg',
  'product-tags.jpg': 'process-foil.jpg',
  'product-posters.jpg': 'process-printing.jpg',
  'product-catalogs.jpg': 'why-2.jpg',
  'product-header-cards.jpg': 'process-diecut.jpg',
  'process-uv.jpg': 'process-foil.jpg',
  'process-lamination.jpg': 'hero-1-duplex.jpg',
  'industry-watch.jpg': 'hero-3-rigid.jpg',
  'industry-automotive.jpg': 'hero-2-corrugated.jpg',
  'industry-textile.jpg': 'hero-1-duplex.jpg',
  'industry-pharma.jpg': 'why-2.jpg',
  'industry-electrical.jpg': 'why-1.jpg',
  'industry-food.jpg': 'why-3.jpg',
  'blog-1.jpg': 'hero-1-duplex.jpg',
  'blog-2.jpg': 'hero-2-corrugated.jpg',
  'blog-3.jpg': 'process-foil.jpg',
  'blog-4.jpg': 'hero-3-rigid.jpg',
  'blog-5.jpg': 'process-printing.jpg',
  'blog-6.jpg': 'why-2.jpg',
  'og-banner.jpg': 'hero-1-duplex.jpg',
};

/**
 * Progressive Photorealistic ImageSlot:
 * Uses the exact slot file if registered in AVAILABLE_IMAGES, otherwise maps
 * to the closest generated commercial packaging photo so every page renders
 * real photography with AVIF + WebP + JPEG fallback and zero broken images.
 */
export function ImageSlot({
  filename,
  alt,
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 1200px',
  className = '',
  blurDataURL,
}: ImageSlotProps) {
  const resolvedFile = AVAILABLE_IMAGES.has(filename)
    ? filename
    : SLOT_FALLBACK_PHOTO[filename] || 'hero-1-duplex.jpg';

  const base = resolvedFile.replace(/\.(jpe?g|webp|avif)$/i, '');

  return (
    <picture className={`block w-full overflow-hidden ${className}`}>
      <source type="image/avif" srcSet={`/images/${base}.avif`} sizes={sizes} />
      <source type="image/webp" srcSet={`/images/${base}.webp`} sizes={sizes} />
      <img
        src={`/images/${resolvedFile}`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={
          blurDataURL
            ? {
                backgroundImage: `url("${blurDataURL}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : undefined
        }
        className="h-full w-full object-cover"
      />
    </picture>
  );
}
