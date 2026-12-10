/**
 * Default local fallback SVG path for broken or missing product images.
 */
export const PRODUCT_IMAGE_FALLBACK = '/images/products/placeholder-product.svg';

/**
 * Replaces a broken product <img> source with a guaranteed local fallback asset.
 * Guards against infinite onError loops if the fallback itself cannot load.
 * @param {import('react').SyntheticEvent<HTMLImageElement>} event
 */
export function handleProductImageError(event) {
  const img = event?.currentTarget;
  if (!img || img.dataset.fallbackApplied === 'true') return;
  img.dataset.fallbackApplied = 'true';
  img.onerror = null;
  img.src = PRODUCT_IMAGE_FALLBACK;
}
