import Image from 'next/image';
import { CSSProperties } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  blurDataURL?: string;
}

/**
 * Optimized Image component leveraging Next.js 16 image optimization
 * Features:
 * - Automatic format selection (AVIF, WebP, PNG/JPEG)
 * - Responsive images with sizes
 * - Blur-up placeholder support
 * - Quality optimization
 * - Lazy loading by default
 */
export function OptimizedImage({
  src,
  alt,
  width,
  height,
  fill,
  className,
  style,
  priority = false,
  quality = 75,
  sizes,
  blurDataURL,
}: OptimizedImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      fill={fill}
      className={className}
      style={style}
      priority={priority}
      quality={quality}
      sizes={sizes || '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
      placeholder={blurDataURL ? 'blur' : 'empty'}
      blurDataURL={blurDataURL}
      // Next.js 16: Support for AVIF and WebP
      // This is automatically handled by the Image component
    />
  );
}

/**
 * Property image component with optimized loading
 */
export function PropertyImage({
  src,
  alt,
  priority = false,
  className = '',
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      fill
      priority={priority}
      className={`object-cover ${className}`}
      sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
    />
  );
}

/**
 * Agent profile image component
 */
export function AgentImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      width={100}
      height={100}
      className={`rounded-full object-cover ${className}`}
      quality={85}
    />
  );
}

/**
 * Gallery image component for modal/lightbox
 */
export function GalleryImage({
  src,
  alt,
  priority = false,
  className = '',
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      fill
      priority={priority}
      className={`object-contain ${className}`}
      quality={90}
      sizes="(max-width: 768px) 100vw, 80vw"
    />
  );
}
