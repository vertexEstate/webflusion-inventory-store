import React, { useState, useEffect } from 'react';
import { ImageIcon } from 'lucide-react';
import { assetUrl } from '../utils/images';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallbackSrc?: string;
  showPlaceholder?: boolean;
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  showPlaceholder = true,
  loading = 'eager',
  ...props
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(() => assetUrl(src));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(assetUrl(src));
    setFailed(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  if (failed && showPlaceholder) {
    return (
      <div
        className={`flex items-center justify-center bg-[#111] text-gray-600 ${className}`}
        role="img"
        aria-label={alt}>
        <ImageIcon className="h-8 w-8 opacity-40" />
      </div>
    );
  }

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      onError={handleError}
    />
  );
}
