import React from 'react';
import type { Quality } from '../App';

interface QualitySelectorProps {
  selectedQuality: Quality;
  onQualityChange: (quality: Quality) => void;
}

const qualityOptions: { id: Quality; label: string }[] = [
  { id: 'standard', label: 'Standard' },
  { id: 'high', label: 'Élevée' },
  { id: 'maximum', label: 'Maximum' },
];

const QualitySelector: React.FC<QualitySelectorProps> = ({ selectedQuality, onQualityChange }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#2A324B] mb-2">
        2. Choisissez la qualité
      </label>
      <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-200 p-1">
        {qualityOptions.map((option) => (
          <button
            type="button"
            key={option.id}
            onClick={() => onQualityChange(option.id)}
            className={`w-full px-3 py-2 text-sm font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-200 focus:ring-[#2A324B] ${
              selectedQuality === option.id
                ? 'bg-[#2A324B] text-white shadow'
                : 'bg-transparent text-slate-600 hover:bg-slate-300/60'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QualitySelector;