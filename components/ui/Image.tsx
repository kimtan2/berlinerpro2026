import React from 'react';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  width?: number;
  height?: number;
}

// Simple wrapper to replace next/image behavior with standard img
const Image: React.FC<ImageProps> = ({ src, alt, width, height, className, ...props }) => {
  return (
    <img 
      src={src as string} 
      alt={alt} 
      width={width} 
      height={height} 
      className={className} 
      {...props} 
    />
  );
};

export default Image;