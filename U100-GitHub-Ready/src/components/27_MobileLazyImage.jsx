import React, { useState, useRef, useEffect } from 'react';

const MobileLazyImage = ({
  src,
  alt = '',
  placeholder = null,
  fallback = null,
  className = '',
  containerClassName = '',
  loadingClassName = '',
  errorClassName = '',
  onLoad = null,
  onError = null,
  threshold = 0.1,
  rootMargin = '50px',
  fadeInDuration = 300,
  retryCount = 3,
  retryDelay = 1000,
  aspectRatio = null,
  objectFit = 'cover',
  quality = 'auto',
  sizes = null,
  srcSet = null,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryAttempts, setRetryAttempts] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef(null);
  const containerRef = useRef(null);
  const observerRef = useRef(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsInView(true);
          observerRef.current?.unobserve(container);
        }
      },
      {
        threshold,
        rootMargin
      }
    );

    observerRef.current.observe(container);

    return () => {
      observerRef.current?.disconnect();
    };
  }, [threshold, rootMargin]);

  // Load image when in view
  useEffect(() => {
    if (isInView && src && !isLoaded && !isLoading && !hasError) {
      loadImage();
    }
  }, [isInView, src, isLoaded, isLoading, hasError]);

  const loadImage = () => {
    setIsLoading(true);
    setHasError(false);

    const img = new Image();
    
    img.onload = () => {
      setIsLoaded(true);
      setIsLoading(false);
      setHasError(false);
      
      if (onLoad) {
        onLoad();
      }
    };

    img.onerror = () => {
      setIsLoading(false);
      setHasError(true);
      
      if (retryAttempts < retryCount) {
        // Retry after delay
        setTimeout(() => {
          setRetryAttempts(prev => prev + 1);
          loadImage();
        }, retryDelay);
      } else {
        if (onError) {
          onError();
        }
      }
    };

    // Set image source with quality optimization
    if (srcSet) {
      img.srcset = srcSet;
    }
    img.src = optimizeImageUrl(src, quality);
  };

  // Optimize image URL for mobile
  const optimizeImageUrl = (url, quality) => {
    if (!url) return url;
    
    // Add quality parameters for supported services
    if (url.includes('unsplash.com')) {
      return `${url}&q=${quality === 'low' ? '50' : quality === 'high' ? '90' : '75'}&fm=webp`;
    }
    
    if (url.includes('cloudinary.com')) {
      return url.replace('/upload/', `/upload/q_${quality === 'low' ? '50' : quality === 'high' ? '90' : 'auto'},f_auto/`);
    }
    
    return url;
  };

  // Get placeholder component
  const renderPlaceholder = () => {
    if (placeholder) {
      return placeholder;
    }

    return (
      <div className={`bg-gray-200 animate-pulse flex items-center justify-center ${
        aspectRatio ? '' : 'h-48'
      }`}>
        <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
    );
  };

  // Get fallback component
  const renderFallback = () => {
    if (fallback) {
      return fallback;
    }

    return (
      <div className={`bg-gray-100 flex flex-col items-center justify-center text-gray-500 ${
        aspectRatio ? '' : 'h-48'
      }`}>
        <svg className="w-8 h-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <div className="text-sm">Failed to load image</div>
        {retryAttempts < retryCount && (
          <button
            onClick={() => {
              setRetryAttempts(0);
              setHasError(false);
              loadImage();
            }}
            className="text-xs text-purple-600 mt-1 hover:underline"
          >
            Retry
          </button>
        )}
      </div>
    );
  };

  // Get loading indicator
  const renderLoading = () => (
    <div className={`bg-gray-200 animate-pulse flex items-center justify-center ${
      aspectRatio ? '' : 'h-48'
    } ${loadingClassName}`}>
      <div className="flex flex-col items-center">
        <svg className="w-6 h-6 text-gray-400 animate-spin mb-2" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <div className="text-xs text-gray-500">Loading...</div>
      </div>
    </div>
  );

  const containerClasses = `
    relative overflow-hidden
    ${aspectRatio ? `aspect-${aspectRatio}` : ''}
    ${containerClassName}
  `;

  const imageClasses = `
    w-full h-full transition-opacity duration-${fadeInDuration}
    ${objectFit === 'cover' ? 'object-cover' : objectFit === 'contain' ? 'object-contain' : 'object-fill'}
    ${isLoaded ? 'opacity-100' : 'opacity-0'}
    ${className}
  `;

  return (
    <div ref={containerRef} className={containerClasses}>
      {/* Show placeholder when not in view */}
      {!isInView && renderPlaceholder()}
      
      {/* Show loading when in view but loading */}
      {isInView && isLoading && renderLoading()}
      
      {/* Show error state */}
      {isInView && hasError && retryAttempts >= retryCount && (
        <div className={errorClassName}>
          {renderFallback()}
        </div>
      )}
      
      {/* Actual image */}
      {isInView && src && (
        <img
          ref={imgRef}
          src={optimizeImageUrl(src, quality)}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          className={imageClasses}
          loading="lazy"
          onLoad={() => {
            setIsLoaded(true);
            setIsLoading(false);
            if (onLoad) onLoad();
          }}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
            if (onError) onError();
          }}
          {...props}
        />
      )}
      
      {/* Overlay for additional content */}
      {isLoaded && props.overlay && (
        <div className="absolute inset-0 flex items-end">
          <div className="w-full bg-gradient-to-t from-black/50 to-transparent p-4">
            {props.overlay}
          </div>
        </div>
      )}
    </div>
  );
};

// Progressive Image component with multiple quality levels
export const MobileProgressiveImage = ({
  src,
  lowQualitySrc,
  mediumQualitySrc,
  highQualitySrc,
  alt = '',
  className = '',
  ...props
}) => {
  const [currentSrc, setCurrentSrc] = useState(lowQualitySrc || src);
  const [loadedSources, setLoadedSources] = useState(new Set());

  useEffect(() => {
    // Progressive loading strategy
    const sources = [
      { src: lowQualitySrc, quality: 'low' },
      { src: mediumQualitySrc, quality: 'medium' },
      { src: highQualitySrc || src, quality: 'high' }
    ].filter(s => s.src);

    sources.forEach((source, index) => {
      const img = new Image();
      img.onload = () => {
        setLoadedSources(prev => new Set([...prev, source.quality]));
        
        // Update current source to highest quality available
        if (source.quality === 'high' || (source.quality === 'medium' && !highQualitySrc)) {
          setCurrentSrc(source.src);
        }
      };
      img.src = source.src;
    });
  }, [src, lowQualitySrc, mediumQualitySrc, highQualitySrc]);

  return (
    <MobileLazyImage
      src={currentSrc}
      alt={alt}
      className={`transition-all duration-500 ${
        loadedSources.has('high') ? 'filter-none' : 
        loadedSources.has('medium') ? 'filter blur-sm' : 
        'filter blur-md'
      } ${className}`}
      {...props}
    />
  );
};

// Image Gallery component
export const MobileImageGallery = ({
  images = [],
  className = '',
  onImageClick = null,
  showThumbnails = true,
  autoPlay = false,
  autoPlayInterval = 3000,
  alt = 'Gallery image'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);

  useEffect(() => {
    if (!isAutoPlaying || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length, autoPlayInterval]);

  const handleImageClick = (index) => {
    setCurrentIndex(index);
    if (onImageClick) {
      onImageClick(images[index], index);
    }
  };

  const handleSwipeLeft = () => {
    setCurrentIndex(prev => (prev + 1) % images.length);
  };

  const handleSwipeRight = () => {
    setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
  };

  if (images.length === 0) {
    return null;
  }

  return (
    <div className={`relative ${className}`}>
      {/* Main Image */}
      <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
        <MobileLazyImage
          src={images[currentIndex]?.src}
          alt={images[currentIndex]?.alt || alt}
          className="w-full h-full object-cover"
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
        />
        
        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded-full">
            {currentIndex + 1} / {images.length}
          </div>
        )}
        
        {/* Auto-play control */}
        {images.length > 1 && (
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-2 rounded-full"
          >
            {isAutoPlaying ? '⏸️' : '▶️'}
          </button>
        )}
      </div>

      {/* Thumbnails */}
      {showThumbnails && images.length > 1 && (
        <div className="flex space-x-2 mt-3 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => handleImageClick(index)}
              className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                index === currentIndex
                  ? 'border-purple-500 ring-2 ring-purple-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <MobileLazyImage
                src={image.thumbnail || image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Dots Indicator */}
      {!showThumbnails && images.length > 1 && (
        <div className="flex justify-center space-x-2 mt-4">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-purple-600 w-6'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// Avatar component with lazy loading
export const MobileLazyAvatar = ({
  src,
  alt = '',
  size = 'medium',
  fallbackText = '',
  className = '',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'w-8 h-8 text-xs';
      case 'medium':
        return 'w-12 h-12 text-sm';
      case 'large':
        return 'w-16 h-16 text-base';
      case 'xl':
        return 'w-20 h-20 text-lg';
      default:
        return 'w-12 h-12 text-sm';
    }
  };

  const getInitials = (text) => {
    return text
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const avatarClasses = `
    ${getSizeClasses()}
    rounded-full overflow-hidden bg-gray-200 flex items-center justify-center
    ${className}
  `;

  if (hasError || !src) {
    return (
      <div className={`${avatarClasses} bg-purple-100 text-purple-600 font-medium`}>
        {fallbackText ? getInitials(fallbackText) : '👤'}
      </div>
    );
  }

  return (
    <div className={avatarClasses}>
      <MobileLazyImage
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        onError={() => setHasError(true)}
        {...props}
      />
    </div>
  );
};

// Background Image component
export const MobileLazyBackground = ({
  src,
  children,
  overlay = true,
  overlayOpacity = 0.4,
  className = '',
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <MobileLazyImage
          src={src}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setIsLoaded(true)}
          {...props}
        />
      </div>
      
      {/* Overlay */}
      {overlay && (
        <div 
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
        />
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

// Image with zoom functionality
export const MobileZoomableImage = ({
  src,
  alt = '',
  maxZoom = 3,
  className = '',
  ...props
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isZooming, setIsZooming] = useState(false);
  const containerRef = useRef(null);

  const handleDoubleClick = (event) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    if (scale === 1) {
      // Zoom in
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      setScale(2);
      setPosition({
        x: (centerX - x) * 0.5,
        y: (centerY - y) * 0.5
      });
    } else {
      // Zoom out
      setScale(1);
      setPosition({ x: 0, y: 0 });
    }
    
    setIsZooming(true);
    setTimeout(() => setIsZooming(false), 300);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-pointer ${className}`}
      onDoubleClick={handleDoubleClick}
    >
      <MobileLazyImage
        src={src}
        alt={alt}
        className={`w-full h-full transition-transform duration-300 ${
          isZooming ? 'ease-out' : 'ease-in-out'
        }`}
        style={{
          transform: `scale(${scale}) translate(${position.x}px, ${position.y}px)`
        }}
        {...props}
      />
      
      {/* Zoom indicator */}
      {scale > 1 && (
        <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded-full">
          {Math.round(scale * 100)}%
        </div>
      )}
    </div>
  );
};

export default MobileLazyImage;

