import React from 'react';
import type { HistoryItem, Quality } from '../App';
import { HistoryIcon, DownloadIcon, EyeIcon } from './Icons';

interface HistoryProps {
  items: HistoryItem[];
  onReview: (item: HistoryItem) => void;
}

const qualityStyles: Record<Quality, { text: string; className: string }> = {
  standard: { text: 'Standard', className: 'bg-slate-200 text-slate-700' },
  high: { text: 'Élevée', className: 'bg-indigo-100 text-indigo-800' },
  maximum: { text: 'Maximum', className: 'bg-blue-100 text-blue-800' },
};

const History: React.FC<HistoryProps> = ({ items, onReview }) => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <HistoryIcon />
        <h2 className="text-3xl font-bold text-slate-900">Historique des Améliorations</h2>
      </div>
      <div className="space-y-6">
        {items.map((item) => {
          const qualityInfo = qualityStyles[item.quality] || qualityStyles.high;
          return (
            <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-md transition-all duration-300 hover:border-slate-300 hover:shadow-lg">
              
              {/* Interactive Image Preview */}
              <div className="group relative w-full md:w-52 lg:w-64 h-52 lg:h-64 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer">
                <img 
                  src={item.enhancedImage} 
                  alt="Enhanced" 
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300" 
                />
                <img 
                  src={item.originalImage} 
                  alt="Original" 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 text-xs font-bold text-white bg-black/50 rounded-full opacity-100 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none">
                  AMÉLIORÉE
                </div>
                <div className="absolute bottom-2 left-2 px-2 py-0.5 text-xs font-bold text-white bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  ORIGINAL
                </div>
                 <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity"></div>
                 <p className="absolute top-2 right-2 text-xs text-white/80 font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Survoler pour comparer</p>
              </div>

              {/* Content: Prompt & Actions */}
              <div className="flex flex-col justify-between items-start h-full w-full">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-xs text-slate-500">
                      {new Date(item.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${qualityInfo.className}`}>
                      {qualityInfo.text}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 font-normal bg-slate-100 px-3 py-2 rounded-md line-clamp-3">
                    {item.prompt}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 w-full md:w-auto mt-4 md:mt-0">
                  <button
                    onClick={() => onReview(item)}
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold py-2 px-3 rounded-lg transition-colors duration-200 text-sm"
                    aria-label="Revoir cette amélioration"
                  >
                    <EyeIcon />
                    Revoir
                  </button>
                  <a
                    href={item.enhancedImage}
                    download={`enhanced-image-${item.id}.${item.originalImageType.split('/')[1] || 'png'}`}
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#2A324B] hover:bg-opacity-90 text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-200 text-sm"
                    aria-label="Télécharger l'image améliorée"
                  >
                    <DownloadIcon />
                    Télécharger
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default History;