
import React, { useState, useCallback } from 'react';
import { generateThumbnail } from './services/geminiService';
import { Spinner } from './components/Spinner';
import { WandSparklesIcon, ImageIcon, AlertTriangleIcon } from './components/IconComponents';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('A gamer with a headset on, looking shocked at a glowing screen');
  const [overlayText, setOverlayText] = useState<string>('I CAN\'T BELIEVE THIS!');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt || !overlayText) {
      setError('Please provide both a subject description and overlay text.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateThumbnail(prompt, overlayText);
      setGeneratedImage(imageUrl);
    } catch (e) {
      console.error(e);
      setError('Failed to generate thumbnail. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, overlayText]);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-4 sm:p-6">
      <header className="w-full max-w-5xl text-center mb-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">
          Viral Thumbnail Generator
        </h1>
        <p className="text-slate-400 mt-2 text-lg">
          Create click-worthy YouTube thumbnails with AI in seconds.
        </p>
      </header>

      <main className="w-full max-w-5xl flex flex-col lg:flex-row gap-8">
        {/* Left Panel: Inputs */}
        <div className="flex-1 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">1. Describe your Thumbnail</h2>
          <div className="space-y-6">
            <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
                Subject & Emotion
              </label>
              <textarea
                id="prompt"
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full p-3 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-200 resize-none"
                placeholder="e.g., An astronaut discovering a glowing alien artifact on Mars, looking amazed."
              />
            </div>
            <div>
              <label htmlFor="overlayText" className="block text-sm font-medium text-slate-300 mb-2">
                Bold Overlay Text
              </label>
              <input
                id="overlayText"
                type="text"
                value={overlayText}
                onChange={(e) => setOverlayText(e.target.value)}
                className="w-full p-3 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-200"
                placeholder="e.g., WORLD'S BIGGEST SECRET!"
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full mt-8 py-3 px-6 flex items-center justify-center gap-3 font-bold text-slate-900 bg-yellow-400 rounded-lg shadow-lg hover:bg-yellow-500 disabled:bg-slate-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
          >
            {isLoading ? (
              <>
                <Spinner />
                Generating...
              </>
            ) : (
              <>
                <WandSparklesIcon />
                Generate Thumbnail
              </>
            )}
          </button>
        </div>

        {/* Right Panel: Output */}
        <div className="flex-1 flex flex-col bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">2. Get Your Result</h2>
          <div className="aspect-video w-full bg-slate-900 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-600 overflow-hidden">
            {isLoading ? (
              <div className="text-center text-slate-400">
                <Spinner className="h-12 w-12 mx-auto" />
                <p className="mt-4 font-semibold">AI is creating magic...</p>
                <p className="text-sm">This can take a moment.</p>
              </div>
            ) : error ? (
               <div className="text-center text-red-400 p-4">
                 <AlertTriangleIcon className="h-12 w-12 mx-auto" />
                 <p className="mt-4 font-semibold">An Error Occurred</p>
                 <p className="text-sm">{error}</p>
               </div>
            ) : generatedImage ? (
              <img src={generatedImage} alt="Generated thumbnail" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center text-slate-500">
                <ImageIcon className="h-16 w-16 mx-auto" />
                <p className="mt-4 font-semibold">Your thumbnail will appear here</p>
              </div>
            )}
          </div>
            {generatedImage && !isLoading && (
                <a
                href={generatedImage}
                download="youtube-thumbnail.jpg"
                className="w-full mt-6 py-2 px-4 text-center font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:bg-slate-500 transition-colors duration-200"
                >
                Download Image
                </a>
            )}
        </div>
      </main>
    </div>
  );
};

export default App;
