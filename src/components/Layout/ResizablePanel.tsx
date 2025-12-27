import React, { useState, useRef, useEffect } from 'react';

interface ResizablePanelProps {
  children: React.ReactNode;
  direction: 'horizontal' | 'vertical';
  initialSize: number;
  minSize: number;
  maxSize: number;
  onResize: (size: number) => void;
}

export const ResizablePanel: React.FC<ResizablePanelProps> = ({
  children,
  direction,
  initialSize,
  minSize,
  maxSize,
  onResize
}) => {
  const [isResizing, setIsResizing] = useState(false);
  const [size, setSize] = useState(initialSize);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing || !panelRef.current) return;

      const rect = panelRef.current.getBoundingClientRect();
      let newSize: number;

      if (direction === 'horizontal') {
        newSize = e.clientX - rect.left;
      } else {
        newSize = rect.bottom - e.clientY;
      }

      newSize = Math.max(minSize, Math.min(maxSize, newSize));
      setSize(newSize);
      onResize(newSize);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, direction, minSize, maxSize, onResize]);

  const handleMouseDown = () => {
    setIsResizing(true);
  };

  return (
    <div
      ref={panelRef}
      className="relative"
      style={{
        [direction === 'horizontal' ? 'width' : 'height']: `${size}px`
      }}
    >
      {children}
      <div
        className={`absolute ${
          direction === 'horizontal'
            ? 'right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-[#007acc]'
            : 'bottom-0 left-0 right-0 h-1 cursor-row-resize hover:bg-[#007acc]'
        } bg-[#464647] transition-colors`}
        onMouseDown={handleMouseDown}
      />
    </div>
  );
};