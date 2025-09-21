import React from 'react';
import './ImagePlaceholder.css';

interface ImagePlaceholderProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  backgroundColor?: string;
  icon?: string;
  text?: string;
  className?: string;
}

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  width = '100%',
  height = '200px',
  borderRadius = '8px',
  backgroundColor = '#1e293b',
  icon = '🏫',
  text = 'University Image',
  className = ''
}) => {
  return (
    <div 
      className={`image-placeholder ${className}`}
      style={{ width, height, borderRadius, backgroundColor }}
    >
      <div className="placeholder-content">
        <span className="placeholder-icon">{icon}</span>
        <span className="placeholder-text">{text}</span>
      </div>
    </div>
  );
};

export default ImagePlaceholder;