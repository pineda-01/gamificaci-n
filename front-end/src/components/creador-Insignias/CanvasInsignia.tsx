import React from 'react';
import type { Badge } from '../../types/insignias';

interface CanvasInsigniaProps {
  insignia: Badge;
}

const getShapeStyle = (shape: Badge['shape']): React.CSSProperties => {
  switch (shape) {
    case 'circle':
      return { borderRadius: '50%' };
    case 'square':
      return { borderRadius: '10%' };
    case 'shield':
      return { clipPath: 'polygon(0 10%, 50% 0, 100% 10%, 100% 90%, 50% 100%, 0 90%)' };
    case 'hexagon':
      return { clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' };
    default:
      return {};
  }
};

const getPaddingClass = (shape: Badge['shape']): string => {
  switch (shape) {
    case 'shield':
      return 'p-5';
    case 'hexagon':
      return 'p-4';
    default:
      return 'p-2';
  }
};

const CanvasInsignia: React.FC<CanvasInsigniaProps> = ({ insignia }) => {
  const shapeStyle = getShapeStyle(insignia.shape);

  const borderStyle: React.CSSProperties = {
    backgroundColor: insignia.borderWidth > 0 ? insignia.borderColor : 'transparent',
    padding: `${insignia.borderWidth}px`,
    ...shapeStyle,
  };

  const backgroundStyle: React.CSSProperties = {
    backgroundColor: insignia.backgroundColor,
    width: '100%',
    height: '100%',
    ...shapeStyle,
  };
  
  const textStyle: React.CSSProperties = {
    color: insignia.textColor,
    fontSize: `${insignia.fontSize}px`,
    fontFamily: insignia.fontFamily,
    textShadow: '1px 1px 3px rgba(0,0,0,0.5)',
  };

  return (
    <div className="w-48 h-48 shadow-lg" style={borderStyle}>
      <div
        className={`relative w-full h-full flex items-center justify-center text-center overflow-hidden ${getPaddingClass(insignia.shape)}`}
        style={backgroundStyle}
      >
        {insignia.imageUrl && (
          <div className="absolute inset-0 w-full h-full" style={shapeStyle}>
            <img src={insignia.imageUrl} alt="insignia icon" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        )}
        <span className="relative z-10 font-bold break-words" style={textStyle}>
          {insignia.text}
        </span>
      </div>
    </div>
  );
};

export default CanvasInsignia;