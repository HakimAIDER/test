import React from 'react';

export const SparklesIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
    <path d="M12 3a6 6 0 0 0 9 9a9 9 0 1 1-9-9Z"></path>
  </svg>
);

export const UploadIcon: React.FC = () => (
    <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const ImageIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
        <circle cx="9" cy="9" r="2"></circle>
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
    </svg>
);

export const HistoryIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500">
      <path d="M3 3v5h5"></path>
      <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"></path>
      <path d="M12 7v5l4 2"></path>
    </svg>
);

export const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
);

export const EyeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

export const MagicWandIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 4V2"></path>
      <path d="M15 10V8"></path>
      <path d="M12.3 7.7 11 9"></path>
      <path d="M5 4v2"></path>
      <path d="M5 10v2"></path>
      <path d="M19.7 7.7 18 9"></path>
      <path d="M12 22a2.4 2.4 0 0 0 2.5-2.5V18a5 5 0 0 0-5 0v1.5A2.5 2.5 0 0 0 12 22Z"></path>
      <path d="M19 2v2"></path>
      <path d="M19 10v2"></path>
      <path d="m21 7-1.7 1.3"></path>
      <path d="m3 7 1.7 1.3"></path>
    </svg>
);

export const LaCafLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg
      viewBox="0 0 135 55"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <text
        x="2"
        y="42"
        fontFamily="sans-serif"
        fontSize="34"
        fontWeight="800"
        transform="rotate(-10 20 35)"
        fill="#2A324B"
      >
        la
      </text>
      <text
        x="40"
        y="50"
        fontFamily="sans-serif"
        fontSize="55"
        fontWeight="800"
        fill="#2A324B"
      >
        Caf
      </text>
    </svg>
);