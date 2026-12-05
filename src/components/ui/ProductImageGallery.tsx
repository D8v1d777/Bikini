import React, { useState } from 'react';
import { cn } from '../../utils/helpers';
import { CampaignImage } from './CampaignImage';
import type { ProductImage } from '../../types/index';

/**
 * ProductImageGallery Component
 *
 * Features:
 * - Hero/main image with lazy loading and fallback
 * - Thumbnail navigation (customizable sizes)
 * - Gallery navigation (prev/next)
 * - Keyboard accessible
 * - Chrome highlighting on active thumbnail
 */

export interface ProductImageGalleryProps {
  /** Array of product images */
  images: ProductImage[];
  /** Initial image index */
  initialIndex?: number;
  /** CSS class name */
  className?: string;
  /** Whether to show thumbnails */
  showThumbnails?: boolean;
  /** Thumbnail size: sm, md, lg */
  thumbnailSize?: 'sm' | 'md' | 'lg';
  /** Custom thumbnail count */
  thumbnailCount?: number;
  /** Callback when image changes */
  onImageChange?: (index: number, image: ProductImage) => void;
  /** Whether thumbnails should be vertical */
  verticalThumbnails?: boolean;
}

export const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
  images,
  initialIndex = 0,
  className,
  showThumbnails = true,
  thumbnailSize = 'md',
  thumbnailCount,
  onImageChange,
  verticalThumbnails = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  if (!images || images.length === 0) {
    return (
      <div
        className={cn('relative overflow-hidden rounded-lg', className)}
        aria-label="No images available"
      >
        <div className="bg-surface-card flex items-center justify-center">
          <span className="text-muted-foreground">No images available</span>
        </div>
      </div>
    );
  }

  const currentImage = images[currentIndex];

  const handleImageSelect = (index: number) => {
    setCurrentIndex(index);
    onImageChange?.(index, images[index]);
  };

  const handlePrev = () => {
    const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    handleImageSelect(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    handleImageSelect(nextIndex);
  };

  const thumbnailSizes = {
    sm: 'thumb-sm',
    md: 'thumb-md',
    lg: 'thumb-lg',
  };

  const visibleThumbnails = thumbnailCount
    ? images.slice(0, thumbnailCount)
    : images;

  return (
    <div
      className={cn(
        'relative group',
        verticalThumbnails ? 'flex gap-4' : 'flex flex-col md:flex-row gap-4',
        className
      )}
    >
      {/* Main Image */}
      <div className="relative flex-1">
        <CampaignImage
          src={`/images/products/${currentImage.src.split('/')[2]}/${currentIndex === 0 ? currentImage.src.split('/').pop()?.replace('-hero', '-hero') : currentImage.src.split('/').pop()}`}
          alt={currentImage.alt}
          composition="product-hero"
          priority={true}
          className="w-full aspect-product rounded-lg"
        />

        {/* Navigation arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Previous image"
        >
          <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Next image"
        >
          <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Image indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 bg-background/60 backdrop-blur-sm px-2 py-1 rounded-full">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => handleImageSelect(index)}
              className={cn(
                'w-2 h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-primary',
                index === currentIndex ? 'bg-primary w-3' : 'bg-muted-foreground/40 hover:bg-muted-foreground/60'
              )}
              aria-label={`Image ${index + 1} of ${images.length}`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      {showThumbnails && (
        <div
          className={cn(
            'flex gap-2 overflow-x-auto py-2',
            verticalThumbnails ? 'flex-col max-h-96' : 'flex-row md:flex-col',
            verticalThumbnails ? 'w-16' : 'w-20'
          )}
          role="tablist"
          aria-label="Gallery thumbnails"
        >
          {visibleThumbnails.map((image, index) => (
            <button
              key={index}
              onClick={() => handleImageSelect(index)}
              className={cn(
                'relative flex-shrink-0 border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary',
                index === currentIndex
                  ? 'border-chrome-highlight chrome-edge'
                  : 'border-transparent hover:border-chrome-border',
                thumbnailSizes[thumbnailSize]
              )}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={image.alt}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover rounded"
                loading="lazy"
              />
              {/* Active thumbnail highlight */}
              {index === currentIndex && (
                <div className="absolute -top-px -left-px -right-px -bottom-px border-2 border-chrome-highlight rounded" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImageGallery;