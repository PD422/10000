import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

const MobileVirtualList = ({
  items = [],
  itemHeight = 80,
  containerHeight = 400,
  renderItem,
  overscan = 5,
  onEndReached = null,
  endReachedThreshold = 0.8,
  loading = false,
  hasMore = true,
  loadingComponent = null,
  emptyComponent = null,
  className = '',
  ...props
}) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerSize, setContainerSize] = useState({ width: 0, height: containerHeight });
  const containerRef = useRef(null);
  const scrollElementRef = useRef(null);

  // Calculate visible range
  const visibleRange = useMemo(() => {
    const start = Math.floor(scrollTop / itemHeight);
    const visibleCount = Math.ceil(containerSize.height / itemHeight);
    const end = Math.min(start + visibleCount, items.length);
    
    return {
      start: Math.max(0, start - overscan),
      end: Math.min(items.length, end + overscan)
    };
  }, [scrollTop, itemHeight, containerSize.height, items.length, overscan]);

  // Visible items
  const visibleItems = useMemo(() => {
    return items.slice(visibleRange.start, visibleRange.end).map((item, index) => ({
      ...item,
      index: visibleRange.start + index,
      key: item.id || visibleRange.start + index
    }));
  }, [items, visibleRange]);

  // Handle scroll
  const handleScroll = useCallback((event) => {
    const scrollTop = event.target.scrollTop;
    setScrollTop(scrollTop);
    
    // Check if near end
    if (onEndReached && hasMore && !loading) {
      const { scrollHeight, clientHeight } = event.target;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;
      
      if (scrollPercentage >= endReachedThreshold) {
        onEndReached();
      }
    }
  }, [onEndReached, hasMore, loading, endReachedThreshold]);

  // Handle container resize
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      const [entry] = entries;
      setContainerSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height
      });
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, []);

  // Scroll to item
  const scrollToItem = useCallback((index) => {
    const scrollElement = scrollElementRef.current;
    if (!scrollElement) return;

    const targetScrollTop = index * itemHeight;
    scrollElement.scrollTo({
      top: targetScrollTop,
      behavior: 'smooth'
    });
  }, [itemHeight]);

  // Get total height
  const totalHeight = items.length * itemHeight;

  // Default loading component
  const defaultLoadingComponent = (
    <div className="flex items-center justify-center py-8">
      <div className="flex items-center space-x-2">
        <svg className="animate-spin h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-gray-600">Loading more...</span>
      </div>
    </div>
  );

  // Default empty component
  const defaultEmptyComponent = (
    <div className="flex flex-col items-center justify-center py-12 text-gray-500">
      <div className="text-4xl mb-4">📭</div>
      <div className="text-lg font-medium mb-2">No items found</div>
      <div className="text-sm">There are no items to display</div>
    </div>
  );

  if (items.length === 0 && !loading) {
    return (
      <div className={`${className}`} ref={containerRef}>
        {emptyComponent || defaultEmptyComponent}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ height: containerHeight }}
      {...props}
    >
      <div
        ref={scrollElementRef}
        className="h-full overflow-auto"
        onScroll={handleScroll}
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitScrollbar: { display: 'none' }
        }}
      >
        {/* Virtual spacer before visible items */}
        {visibleRange.start > 0 && (
          <div style={{ height: visibleRange.start * itemHeight }} />
        )}

        {/* Visible items */}
        <div>
          {visibleItems.map((item) => (
            <div
              key={item.key}
              style={{ height: itemHeight }}
              className="flex-shrink-0"
            >
              {renderItem(item, item.index)}
            </div>
          ))}
        </div>

        {/* Virtual spacer after visible items */}
        {visibleRange.end < items.length && (
          <div style={{ height: (items.length - visibleRange.end) * itemHeight }} />
        )}

        {/* Loading indicator */}
        {loading && (loadingComponent || defaultLoadingComponent)}
      </div>

      {/* Scroll indicator */}
      {items.length > 0 && (
        <div className="absolute right-1 top-2 bottom-2 w-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="w-full bg-purple-600 rounded-full transition-all duration-100"
            style={{
              height: `${Math.min((containerSize.height / totalHeight) * 100, 100)}%`,
              transform: `translateY(${(scrollTop / (totalHeight - containerSize.height)) * (containerSize.height - (containerSize.height / totalHeight) * containerSize.height)}px)`
            }}
          />
        </div>
      )}
    </div>
  );
};

// Grid Virtual List variant
export const MobileVirtualGrid = ({
  items = [],
  itemHeight = 200,
  itemsPerRow = 2,
  gap = 16,
  containerHeight = 400,
  renderItem,
  overscan = 2,
  onEndReached = null,
  endReachedThreshold = 0.8,
  loading = false,
  hasMore = true,
  className = '',
  ...props
}) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerSize, setContainerSize] = useState({ width: 0, height: containerHeight });
  const containerRef = useRef(null);

  // Calculate grid dimensions
  const rowHeight = itemHeight + gap;
  const totalRows = Math.ceil(items.length / itemsPerRow);
  const totalHeight = totalRows * rowHeight - gap;

  // Calculate visible range
  const visibleRange = useMemo(() => {
    const startRow = Math.floor(scrollTop / rowHeight);
    const visibleRows = Math.ceil(containerSize.height / rowHeight);
    const endRow = Math.min(startRow + visibleRows, totalRows);
    
    return {
      startRow: Math.max(0, startRow - overscan),
      endRow: Math.min(totalRows, endRow + overscan),
      start: Math.max(0, (startRow - overscan) * itemsPerRow),
      end: Math.min(items.length, (endRow + overscan) * itemsPerRow)
    };
  }, [scrollTop, rowHeight, containerSize.height, totalRows, itemsPerRow, overscan]);

  // Visible rows
  const visibleRows = useMemo(() => {
    const rows = [];
    for (let row = visibleRange.startRow; row < visibleRange.endRow; row++) {
      const rowItems = [];
      for (let col = 0; col < itemsPerRow; col++) {
        const index = row * itemsPerRow + col;
        if (index < items.length) {
          rowItems.push({
            ...items[index],
            index,
            key: items[index].id || index
          });
        }
      }
      if (rowItems.length > 0) {
        rows.push({ row, items: rowItems });
      }
    }
    return rows;
  }, [items, visibleRange, itemsPerRow]);

  // Handle scroll
  const handleScroll = useCallback((event) => {
    const scrollTop = event.target.scrollTop;
    setScrollTop(scrollTop);
    
    // Check if near end
    if (onEndReached && hasMore && !loading) {
      const { scrollHeight, clientHeight } = event.target;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;
      
      if (scrollPercentage >= endReachedThreshold) {
        onEndReached();
      }
    }
  }, [onEndReached, hasMore, loading, endReachedThreshold]);

  // Handle container resize
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      const [entry] = entries;
      setContainerSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height
      });
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ height: containerHeight }}
      {...props}
    >
      <div
        className="h-full overflow-auto"
        onScroll={handleScroll}
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitScrollbar: { display: 'none' }
        }}
      >
        {/* Virtual spacer before visible rows */}
        {visibleRange.startRow > 0 && (
          <div style={{ height: visibleRange.startRow * rowHeight }} />
        )}

        {/* Visible rows */}
        <div style={{ paddingBottom: gap }}>
          {visibleRows.map(({ row, items: rowItems }) => (
            <div
              key={row}
              className="flex"
              style={{
                height: itemHeight,
                marginBottom: gap,
                gap: `${gap}px`
              }}
            >
              {rowItems.map((item) => (
                <div
                  key={item.key}
                  style={{
                    width: `calc((100% - ${(itemsPerRow - 1) * gap}px) / ${itemsPerRow})`
                  }}
                >
                  {renderItem(item, item.index)}
                </div>
              ))}
              
              {/* Fill remaining space if last row is incomplete */}
              {rowItems.length < itemsPerRow && (
                <div style={{
                  width: `calc((100% - ${(itemsPerRow - 1) * gap}px) / ${itemsPerRow} * ${itemsPerRow - rowItems.length})`
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Virtual spacer after visible rows */}
        {visibleRange.endRow < totalRows && (
          <div style={{ height: (totalRows - visibleRange.endRow) * rowHeight }} />
        )}

        {/* Loading indicator */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="flex items-center space-x-2">
              <svg className="animate-spin h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span className="text-gray-600">Loading more...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Infinite scroll variant
export const MobileInfiniteList = ({
  items = [],
  itemHeight = 80,
  containerHeight = 400,
  renderItem,
  loadMore,
  hasMore = true,
  loading = false,
  threshold = 200,
  className = '',
  ...props
}) => {
  const [allItems, setAllItems] = useState(items);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Update items when prop changes
  useEffect(() => {
    setAllItems(items);
  }, [items]);

  // Handle end reached
  const handleEndReached = useCallback(async () => {
    if (isLoadingMore || !hasMore || !loadMore) return;

    setIsLoadingMore(true);
    try {
      const newItems = await loadMore();
      if (newItems && newItems.length > 0) {
        setAllItems(prev => [...prev, ...newItems]);
      }
    } catch (error) {
      console.error('Failed to load more items:', error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMore, loadMore]);

  return (
    <MobileVirtualList
      items={allItems}
      itemHeight={itemHeight}
      containerHeight={containerHeight}
      renderItem={renderItem}
      onEndReached={handleEndReached}
      loading={loading || isLoadingMore}
      hasMore={hasMore}
      className={className}
      {...props}
    />
  );
};

// Performance optimized list item
export const MobileVirtualListItem = React.memo(({
  children,
  index,
  style = {},
  className = '',
  onClick = null,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef(null);

  // Intersection observer for additional optimization
  useEffect(() => {
    const item = itemRef.current;
    if (!item) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(item);
    return () => observer.disconnect();
  }, []);

  const handleClick = () => {
    // Haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
    
    if (onClick) {
      onClick(index);
    }
  };

  return (
    <div
      ref={itemRef}
      className={`transition-opacity duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-70'
      } ${onClick ? 'cursor-pointer active:bg-gray-50' : ''} ${className}`}
      style={style}
      onClick={handleClick}
      {...props}
    >
      {children}
    </div>
  );
});

// Sectioned list variant
export const MobileSectionedVirtualList = ({
  sections = [],
  sectionHeaderHeight = 40,
  itemHeight = 80,
  containerHeight = 400,
  renderSectionHeader,
  renderItem,
  className = '',
  ...props
}) => {
  // Flatten sections into items with section info
  const flattenedItems = useMemo(() => {
    const items = [];
    
    sections.forEach((section, sectionIndex) => {
      // Add section header
      items.push({
        type: 'header',
        section,
        sectionIndex,
        height: sectionHeaderHeight,
        id: `header-${sectionIndex}`
      });
      
      // Add section items
      section.items.forEach((item, itemIndex) => {
        items.push({
          type: 'item',
          ...item,
          section,
          sectionIndex,
          itemIndex,
          height: itemHeight,
          id: item.id || `item-${sectionIndex}-${itemIndex}`
        });
      });
    });
    
    return items;
  }, [sections, sectionHeaderHeight, itemHeight]);

  // Custom render function
  const renderFlattenedItem = (item, index) => {
    if (item.type === 'header') {
      return (
        <div className="sticky top-0 z-10 bg-gray-50 border-b border-gray-200">
          {renderSectionHeader ? renderSectionHeader(item.section, item.sectionIndex) : (
            <div className="px-4 py-2 font-medium text-gray-900">
              {item.section.title}
            </div>
          )}
        </div>
      );
    }
    
    return renderItem(item, item.itemIndex, item.section, item.sectionIndex);
  };

  // Variable height calculation
  const getItemHeight = (index) => {
    const item = flattenedItems[index];
    return item?.height || itemHeight;
  };

  return (
    <MobileVirtualList
      items={flattenedItems}
      itemHeight={itemHeight} // Average height
      containerHeight={containerHeight}
      renderItem={renderFlattenedItem}
      className={className}
      {...props}
    />
  );
};

// Hook for virtual list state management
export const useVirtualList = ({
  items = [],
  itemHeight = 80,
  containerHeight = 400,
  overscan = 5
}) => {
  const [scrollTop, setScrollTop] = useState(0);

  const visibleRange = useMemo(() => {
    const start = Math.floor(scrollTop / itemHeight);
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    const end = Math.min(start + visibleCount, items.length);
    
    return {
      start: Math.max(0, start - overscan),
      end: Math.min(items.length, end + overscan)
    };
  }, [scrollTop, itemHeight, containerHeight, items.length, overscan]);

  const visibleItems = useMemo(() => {
    return items.slice(visibleRange.start, visibleRange.end);
  }, [items, visibleRange]);

  const totalHeight = items.length * itemHeight;

  return {
    visibleRange,
    visibleItems,
    totalHeight,
    scrollTop,
    setScrollTop
  };
};

export default MobileVirtualList;

