import React from 'react';
import { ImageIcon } from './Icons';
import Spinner from './Spinner';

interface ImageDisplayProps {
  title: string;
  src: string | null;
  isLoading?: boolean;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, src, isLoading = false }) => {
  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-center mb-4 text-slate-600">{title}</h3>
      <div className="relative aspect-square w-full bg-white border border-slate-200 rounded-lg flex items-center justify-center overflow-hidden shadow-lg">
        {isLoading ? (
          <Spinner />
        ) : src ? (
          <img src={src} alt={title} className="object-contain w-full h-full" />
        ) : (
          <div className="text-slate-400 flex flex-col items-center">
            <ImageIcon />
            <span className="mt-2 text-sm">L'image apparaîtra ici</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageDisplay;