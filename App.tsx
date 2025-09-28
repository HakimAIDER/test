import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ImageDisplay from './components/ImageDisplay';
import QualitySelector from './components/QualitySelector';
import History from './components/History';
import { enhanceImage } from './services/geminiService';
import { fileToBase64 } from './utils/imageUtils';
import { MagicWandIcon } from './components/Icons';
import Spinner from './components/Spinner';

export type Quality = 'standard' | 'high' | 'maximum';

export interface HistoryItem {
  id: string;
  originalImage: string;
  originalImageType: string;
  enhancedImage: string;
  prompt: string;
  quality: Quality;
  timestamp: number;
}

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [quality, setQuality] = useState<Quality>('high');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem('imageEnhancerHistory');
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('imageEnhancerHistory', JSON.stringify(history));
    }
  }, [history]);

  const handleImageChange = (file: File) => {
    setOriginalImage(file);
    setEnhancedImage(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const getEnhancementPrompt = useCallback((): string => {
    const qualityPrompts: Record<Quality, string> = {
      standard: "Subtly enhance the image quality, improving clarity and color balance.",
      high: "Significantly enhance the image, making it sharper, more vibrant, and detailed. Apply professional-grade color correction and lighting adjustments.",
      maximum: "Perform a maximum quality enhancement. Upscale the image resolution, dramatically improve details, colors, and lighting to create a visually stunning, high-definition result.",
    };

    let finalPrompt = prompt.trim();
    if (finalPrompt) {
      finalPrompt += `. ${qualityPrompts[quality]}`;
    } else {
      finalPrompt = qualityPrompts[quality];
    }
    return finalPrompt;
  }, [prompt, quality]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!originalImage) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEnhancedImage(null);

    try {
      const base64Data = await fileToBase64(originalImage);
      const finalPrompt = getEnhancementPrompt();

      const result = await enhanceImage(base64Data, originalImage.type, finalPrompt);

      if (result) {
        const enhancedImageUrl = `data:${originalImage.type};base64,${result}`;
        setEnhancedImage(enhancedImageUrl);

        const newHistoryItem: HistoryItem = {
          id: crypto.randomUUID(),
          originalImage: originalImagePreview!,
          originalImageType: originalImage.type,
          enhancedImage: enhancedImageUrl,
          prompt: finalPrompt,
          quality,
          timestamp: Date.now(),
        };
        setHistory(prev => [newHistoryItem, ...prev]);

      } else {
        setError("The AI couldn't generate an enhanced image. Please try a different prompt or image.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReview = (item: HistoryItem) => {
    setOriginalImagePreview(item.originalImage);
    setEnhancedImage(item.enhancedImage);
    setPrompt(item.prompt);
    setQuality(item.quality);
    // Note: We can't recreate the original File object, so re-upload is disabled in this state.
    setOriginalImage(null); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <div className="bg-slate-100 min-h-screen text-slate-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column: Controls */}
          <div className="space-y-6">
            <Header />
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl border border-slate-200 shadow-lg">
              <ImageUploader onImageChange={handleImageChange} />
              <QualitySelector selectedQuality={quality} onQualityChange={setQuality} />
              <div>
                <label htmlFor="prompt" className="block text-sm font-semibold text-[#2A324B] mb-2">
                  3. Décrivez les améliorations (optionnel)
                </label>
                <textarea
                  id="prompt"
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ex: rendre les couleurs plus vives, ajouter un effet de coucher de soleil..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-sm text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || !originalImage}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#2A324B] hover:bg-opacity-90 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? <><Spinner /> En cours...</> : <><MagicWandIcon /> Améliorer l'image</>}
              </button>
            </form>
            {error && <p className="text-red-600 text-sm mt-4 text-center">{error}</p>}
          </div>

          {/* Right Column: Image Displays */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 lg:mt-12">
            <ImageDisplay title="Originale" src={originalImagePreview} />
            <ImageDisplay title="Améliorée" src={enhancedImage} isLoading={isLoading} />
          </div>
        </main>
        
        {history.length > 0 && <History items={history} onReview={handleReview} />}
      </div>
    </div>
  );
};

export default App;