import React, { useState, useRef, useEffect } from 'react';

const MobileChart = ({
  data = [],
  type = 'line',
  width = '100%',
  height = 200,
  color = '#8B5CF6',
  backgroundColor = '#F3F4F6',
  showGrid = true,
  showAxes = true,
  showTooltip = true,
  interactive = true,
  animate = true,
  className = '',
  ...props
}) => {
  const [tooltip, setTooltip] = useState(null);
  const [touchPosition, setTouchPosition] = useState(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const svgRef = useRef(null);
  const containerRef = useRef(null);

  // Chart dimensions
  const margin = { top: 20, right: 20, bottom: 30, left: 40 };
  const chartWidth = 300 - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  // Data processing
  const processedData = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    const xValues = data.map(d => d.x || d.date || d.label);
    const yValues = data.map(d => d.y || d.value || d.amount);
    
    const xMin = Math.min(...xValues.filter(v => typeof v === 'number'));
    const xMax = Math.max(...xValues.filter(v => typeof v === 'number'));
    const yMin = Math.min(...yValues);
    const yMax = Math.max(...yValues);
    
    return data.map((d, index) => ({
      ...d,
      x: typeof d.x === 'number' ? 
        ((d.x - xMin) / (xMax - xMin)) * chartWidth : 
        (index / (data.length - 1)) * chartWidth,
      y: chartHeight - ((d.y || d.value || d.amount - yMin) / (yMax - yMin)) * chartHeight,
      originalX: d.x || d.date || d.label,
      originalY: d.y || d.value || d.amount
    }));
  }, [data, chartWidth, chartHeight]);

  // Generate path for line chart
  const generatePath = () => {
    if (processedData.length === 0) return '';
    
    let path = `M ${processedData[0].x} ${processedData[0].y}`;
    
    if (type === 'smooth') {
      // Smooth curve using quadratic bezier
      for (let i = 1; i < processedData.length; i++) {
        const prev = processedData[i - 1];
        const curr = processedData[i];
        const cpx = (prev.x + curr.x) / 2;
        path += ` Q ${cpx} ${prev.y} ${curr.x} ${curr.y}`;
      }
    } else {
      // Straight lines
      for (let i = 1; i < processedData.length; i++) {
        path += ` L ${processedData[i].x} ${processedData[i].y}`;
      }
    }
    
    return path;
  };

  // Generate area path
  const generateAreaPath = () => {
    if (processedData.length === 0) return '';
    
    const linePath = generatePath();
    const lastPoint = processedData[processedData.length - 1];
    const firstPoint = processedData[0];
    
    return `${linePath} L ${lastPoint.x} ${chartHeight} L ${firstPoint.x} ${chartHeight} Z`;
  };

  // Handle touch interactions
  const handleTouchStart = (event) => {
    if (!interactive) return;
    
    setIsInteracting(true);
    handleTouchMove(event);
  };

  const handleTouchMove = (event) => {
    if (!interactive || !isInteracting) return;
    
    const touch = event.touches[0];
    const rect = svgRef.current?.getBoundingClientRect();
    
    if (rect) {
      const x = touch.clientX - rect.left - margin.left;
      const y = touch.clientY - rect.top - margin.top;
      
      setTouchPosition({ x, y });
      
      // Find nearest data point
      const nearestPoint = processedData.reduce((nearest, point) => {
        const distance = Math.abs(point.x - x);
        return distance < Math.abs(nearest.x - x) ? point : nearest;
      }, processedData[0]);
      
      if (nearestPoint && showTooltip) {
        setTooltip({
          x: nearestPoint.x + margin.left,
          y: nearestPoint.y + margin.top,
          data: nearestPoint
        });
      }
    }
  };

  const handleTouchEnd = () => {
    setIsInteracting(false);
    setTouchPosition(null);
    
    // Hide tooltip after delay
    setTimeout(() => {
      if (!isInteracting) {
        setTooltip(null);
      }
    }, 1000);
  };

  // Format values for display
  const formatValue = (value) => {
    if (typeof value === 'number') {
      if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
      if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
      if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`;
      return `$${value.toFixed(0)}`;
    }
    return value;
  };

  const formatDate = (date) => {
    if (date instanceof Date) {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    return date;
  };

  return (
    <div 
      ref={containerRef}
      className={`relative bg-white rounded-lg border border-gray-200 p-4 ${className}`}
      {...props}
    >
      {/* Chart Title */}
      {props.title && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{props.title}</h3>
          {props.subtitle && (
            <p className="text-sm text-gray-600">{props.subtitle}</p>
          )}
        </div>
      )}

      {/* Chart SVG */}
      <div className="relative">
        <svg
          ref={svgRef}
          width={width}
          height={height}
          viewBox={`0 0 ${chartWidth + margin.left + margin.right} ${height}`}
          className="touch-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Background */}
          <rect
            width={chartWidth + margin.left + margin.right}
            height={height}
            fill={backgroundColor}
            rx="8"
          />
          
          {/* Grid lines */}
          {showGrid && (
            <g className="opacity-30">
              {/* Horizontal grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
                <line
                  key={`h-grid-${index}`}
                  x1={margin.left}
                  y1={margin.top + ratio * chartHeight}
                  x2={margin.left + chartWidth}
                  y2={margin.top + ratio * chartHeight}
                  stroke="#9CA3AF"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
              ))}
              
              {/* Vertical grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
                <line
                  key={`v-grid-${index}`}
                  x1={margin.left + ratio * chartWidth}
                  y1={margin.top}
                  x2={margin.left + ratio * chartWidth}
                  y2={margin.top + chartHeight}
                  stroke="#9CA3AF"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
              ))}
            </g>
          )}

          {/* Chart content */}
          <g transform={`translate(${margin.left}, ${margin.top})`}>
            {type === 'area' && (
              <path
                d={generateAreaPath()}
                fill={color}
                fillOpacity="0.2"
                className={animate ? 'animate-fade-in' : ''}
              />
            )}
            
            {(type === 'line' || type === 'smooth' || type === 'area') && (
              <path
                d={generatePath()}
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={animate ? 'animate-draw-line' : ''}
              />
            )}
            
            {type === 'bar' && (
              <g>
                {processedData.map((point, index) => (
                  <rect
                    key={index}
                    x={point.x - 10}
                    y={point.y}
                    width="20"
                    height={chartHeight - point.y}
                    fill={color}
                    rx="2"
                    className={animate ? 'animate-scale-up' : ''}
                    style={{
                      animationDelay: animate ? `${index * 50}ms` : '0ms'
                    }}
                  />
                ))}
              </g>
            )}
            
            {/* Data points */}
            {(type === 'line' || type === 'smooth' || type === 'area') && (
              <g>
                {processedData.map((point, index) => (
                  <circle
                    key={index}
                    cx={point.x}
                    cy={point.y}
                    r="4"
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    className={`${animate ? 'animate-scale-up' : ''} ${
                      interactive ? 'cursor-pointer hover:r-6' : ''
                    }`}
                    style={{
                      animationDelay: animate ? `${index * 100}ms` : '0ms'
                    }}
                  />
                ))}
              </g>
            )}
            
            {/* Touch indicator */}
            {touchPosition && (
              <g>
                <line
                  x1={touchPosition.x}
                  y1={0}
                  x2={touchPosition.x}
                  y2={chartHeight}
                  stroke={color}
                  strokeWidth="1"
                  strokeDasharray="4,4"
                  opacity="0.7"
                />
                <circle
                  cx={touchPosition.x}
                  cy={touchPosition.y}
                  r="6"
                  fill={color}
                  stroke="white"
                  strokeWidth="2"
                />
              </g>
            )}
          </g>

          {/* Axes */}
          {showAxes && (
            <g className="text-xs fill-gray-600">
              {/* Y-axis */}
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartHeight}
                stroke="#9CA3AF"
                strokeWidth="1"
              />
              
              {/* X-axis */}
              <line
                x1={margin.left}
                y1={margin.top + chartHeight}
                x2={margin.left + chartWidth}
                y2={margin.top + chartHeight}
                stroke="#9CA3AF"
                strokeWidth="1"
              />
            </g>
          )}
        </svg>

        {/* Tooltip */}
        {tooltip && showTooltip && (
          <div
            className="absolute bg-gray-900 text-white text-xs rounded-lg px-3 py-2 pointer-events-none z-10 shadow-lg"
            style={{
              left: tooltip.x,
              top: tooltip.y - 40,
              transform: 'translateX(-50%)'
            }}
          >
            <div className="font-medium">{formatValue(tooltip.data.originalY)}</div>
            <div className="opacity-75">{formatDate(tooltip.data.originalX)}</div>
            
            {/* Tooltip arrow */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2">
              <div className="border-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
        )}
      </div>

      {/* Chart Legend */}
      {props.legend && (
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          {props.legend.map((item, index) => (
            <div key={index} className="flex items-center">
              <div
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: item.color || color }}
              />
              <span className="text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Donut Chart component
export const MobileDonutChart = ({
  data = [],
  size = 200,
  innerRadius = 0.6,
  showLabels = true,
  showValues = true,
  className = '',
  ...props
}) => {
  const [selectedSegment, setSelectedSegment] = useState(null);
  const radius = size / 2 - 10;
  const innerR = radius * innerRadius;

  // Calculate angles
  const total = data.reduce((sum, item) => sum + (item.value || 0), 0);
  let currentAngle = -90; // Start from top

  const segments = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    
    currentAngle += angle;
    
    // Calculate path
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;
    
    const x1 = radius + radius * Math.cos(startAngleRad);
    const y1 = radius + radius * Math.sin(startAngleRad);
    const x2 = radius + radius * Math.cos(endAngleRad);
    const y2 = radius + radius * Math.sin(endAngleRad);
    
    const x3 = radius + innerR * Math.cos(endAngleRad);
    const y3 = radius + innerR * Math.sin(endAngleRad);
    const x4 = radius + innerR * Math.cos(startAngleRad);
    const y4 = radius + innerR * Math.sin(startAngleRad);
    
    const largeArcFlag = angle > 180 ? 1 : 0;
    
    const pathData = [
      `M ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
      'Z'
    ].join(' ');
    
    return {
      ...item,
      index,
      pathData,
      percentage,
      angle,
      startAngle,
      endAngle,
      color: item.color || `hsl(${(index * 360) / data.length}, 70%, 60%)`
    };
  });

  const handleSegmentClick = (segment) => {
    setSelectedSegment(selectedSegment?.index === segment.index ? null : segment);
    
    // Haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  };

  return (
    <div className={`relative ${className}`} {...props}>
      <svg width={size} height={size} className="touch-none">
        {/* Chart segments */}
        <g>
          {segments.map((segment) => (
            <path
              key={segment.index}
              d={segment.pathData}
              fill={segment.color}
              stroke="white"
              strokeWidth="2"
              className={`transition-all duration-200 cursor-pointer ${
                selectedSegment?.index === segment.index ? 'opacity-100 filter drop-shadow-lg' : 'opacity-90 hover:opacity-100'
              }`}
              onClick={() => handleSegmentClick(segment)}
              style={{
                transform: selectedSegment?.index === segment.index ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: `${radius}px ${radius}px`
              }}
            />
          ))}
        </g>
        
        {/* Center content */}
        <g>
          <circle
            cx={radius}
            cy={radius}
            r={innerR}
            fill="white"
            stroke="#E5E7EB"
            strokeWidth="1"
          />
          
          {selectedSegment ? (
            <g>
              <text
                x={radius}
                y={radius - 10}
                textAnchor="middle"
                className="text-sm font-bold fill-gray-900"
              >
                {selectedSegment.percentage.toFixed(1)}%
              </text>
              <text
                x={radius}
                y={radius + 10}
                textAnchor="middle"
                className="text-xs fill-gray-600"
              >
                {selectedSegment.label}
              </text>
            </g>
          ) : (
            <g>
              <text
                x={radius}
                y={radius - 5}
                textAnchor="middle"
                className="text-lg font-bold fill-gray-900"
              >
                {data.length}
              </text>
              <text
                x={radius}
                y={radius + 15}
                textAnchor="middle"
                className="text-xs fill-gray-600"
              >
                Total Items
              </text>
            </g>
          )}
        </g>
      </svg>

      {/* Legend */}
      {showLabels && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          {segments.map((segment) => (
            <div
              key={segment.index}
              className={`flex items-center p-2 rounded-lg cursor-pointer transition-colors ${
                selectedSegment?.index === segment.index ? 'bg-gray-100' : 'hover:bg-gray-50'
              }`}
              onClick={() => handleSegmentClick(segment)}
            >
              <div
                className="w-3 h-3 rounded-full mr-2 flex-shrink-0"
                style={{ backgroundColor: segment.color }}
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-gray-900 truncate">
                  {segment.label}
                </div>
                {showValues && (
                  <div className="text-xs text-gray-600">
                    {formatValue(segment.value)} ({segment.percentage.toFixed(1)}%)
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Bar Chart component
export const MobileBarChart = ({
  data = [],
  width = '100%',
  height = 200,
  color = '#8B5CF6',
  showValues = true,
  horizontal = false,
  className = '',
  ...props
}) => {
  const margin = { top: 20, right: 20, bottom: 30, left: 40 };
  const chartWidth = 300 - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  const maxValue = Math.max(...data.map(d => d.value || 0));
  const barWidth = chartWidth / data.length * 0.8;
  const barSpacing = chartWidth / data.length * 0.2;

  return (
    <div className={`bg-white rounded-lg border border-gray-200 p-4 ${className}`} {...props}>
      {props.title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{props.title}</h3>
      )}
      
      <svg width={width} height={height} viewBox={`0 0 ${chartWidth + margin.left + margin.right} ${height}`}>
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {data.map((item, index) => {
            const barHeight = (item.value / maxValue) * chartHeight;
            const x = index * (barWidth + barSpacing) + barSpacing / 2;
            const y = chartHeight - barHeight;
            
            return (
              <g key={index}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill={item.color || color}
                  rx="2"
                  className="animate-scale-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                />
                
                {showValues && (
                  <text
                    x={x + barWidth / 2}
                    y={y - 5}
                    textAnchor="middle"
                    className="text-xs fill-gray-700 font-medium"
                  >
                    {item.value}
                  </text>
                )}
                
                <text
                  x={x + barWidth / 2}
                  y={chartHeight + 15}
                  textAnchor="middle"
                  className="text-xs fill-gray-600"
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

// Sparkline component for small charts
export const MobileSparkline = ({
  data = [],
  width = 100,
  height = 30,
  color = '#8B5CF6',
  showDots = false,
  className = '',
  ...props
}) => {
  const processedData = useMemo(() => {
    if (data.length === 0) return [];
    
    const values = data.map(d => d.value || d);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    
    return values.map((value, index) => ({
      x: (index / (values.length - 1)) * width,
      y: height - ((value - min) / range) * height,
      value
    }));
  }, [data, width, height]);

  const path = processedData.length > 0 ? 
    `M ${processedData[0].x} ${processedData[0].y} ` +
    processedData.slice(1).map(point => `L ${point.x} ${point.y}`).join(' ') : '';

  return (
    <svg width={width} height={height} className={`${className}`} {...props}>
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {showDots && processedData.map((point, index) => (
        <circle
          key={index}
          cx={point.x}
          cy={point.y}
          r="2"
          fill={color}
        />
      ))}
    </svg>
  );
};

// CSS animations
const styles = `
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes draw-line {
    from { stroke-dasharray: 1000; stroke-dashoffset: 1000; }
    to { stroke-dasharray: 1000; stroke-dashoffset: 0; }
  }
  
  @keyframes scale-up {
    from { transform: scaleY(0); }
    to { transform: scaleY(1); }
  }
  
  .animate-fade-in {
    animation: fade-in 0.5s ease-out;
  }
  
  .animate-draw-line {
    animation: draw-line 1s ease-out;
  }
  
  .animate-scale-up {
    transform-origin: bottom;
    animation: scale-up 0.5s ease-out;
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default MobileChart;

