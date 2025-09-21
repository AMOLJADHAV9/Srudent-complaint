import React from 'react';
import './RealImage.css';

interface RealImageProps {
  src: string;
  alt: string;
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
}

const RealImage: React.FC<RealImageProps> = ({
  src,
  alt,
  width = '100%',
  height = '200px',
  borderRadius = '8px',
  className = ''
}) => {
  return (
    <div 
      className={`real-image-container ${className}`}
      style={{ width, height, borderRadius }}
    >
      <img 
        src={src} 
        alt={alt}
        className="real-image"
        style={{ borderRadius }}
      />
    </div>
  );
};

export default RealImage;