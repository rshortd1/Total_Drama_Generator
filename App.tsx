import React, { useState, useRef, useEffect } from 'react';
import CharacterViewer from './components/CharacterViewer';
import { generateRandomCharacter } from './utils/generator';
import { CharacterTraits } from './types';

const App: React.FC = () => {
  const [character, setCharacter] = useState<CharacterTraits | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    handleRandomize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRandomize = () => {
    setIsGenerating(true);
    // Small delay to allow UI to show "generating" state if desired, 
    // but strictly mostly for visual feedback on button press
    setTimeout(() => {
      setCharacter(generateRandomCharacter());
      setIsGenerating(false);
    }, 100);
  };

  const handleDownload = async () => {
    if (!svgRef.current) return;

    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const canvas = document.createElement('canvas');
    
    // 5000x5000 requested resolution
    const size = 5000; 
    canvas.width = size;
    canvas.height = size;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      // Draw image centered and scaled to fit comfortably
      // The SVG viewbox is -200 0 400 500 (Width 400, Height 500) aspect ratio 0.8
      // We want to fit 5000x5000. 
      
      // Calculate scaling to fit height with padding
      const padding = 200;
      const targetHeight = size - (padding * 2);
      const scaleFactor = targetHeight / 500; // 500 is SVG viewbox height
      
      const drawWidth = 400 * scaleFactor;
      const drawHeight = 500 * scaleFactor;
      const xOffset = (size - drawWidth) / 2;
      const yOffset = (size - drawHeight) / 2;

      ctx.drawImage(img, xOffset, yOffset, drawWidth, drawHeight);
      
      const pngUrl = canvas.toDataURL('image/png');
      
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `drama-island-character-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    };

    img.src = url;
  };

  return (
    <div className="min-h-screen w-full grunge-bg flex items-center justify-center p-4 overflow-hidden">
      
      <div className="bg-white/90 border-4 border-black p-2 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] rounded-xl max-w-4xl w-full flex flex-col md:flex-row gap-8">
        
        {/* Left Side: Character Display */}
        <div className="flex-1 bg-[#e0f2fe] border-2 border-black rounded-lg relative min-h-[400px] md:min-h-[600px] flex items-center justify-center overflow-hidden group">
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]"></div>
          
          {character && (
            <div className="w-full h-full p-8 transition-transform duration-200 transform group-hover:scale-105">
               <CharacterViewer ref={svgRef} traits={character} />
            </div>
          )}
          
          {!character && <div className="text-2xl font-bold animate-pulse">Loading Camper...</div>}
        </div>

        {/* Right Side: Controls */}
        <div className="w-full md:w-80 flex flex-col justify-center gap-6 p-4">
          
          <div className="text-center mb-4">
            <h1 className="text-5xl font-extrabold text-yellow-400 drop-shadow-[3px_3px_0px_rgba(0,0,0,1)] stroke-black text-stroke-2">
              DRAMA
            </h1>
            <h1 className="text-5xl font-extrabold text-white drop-shadow-[3px_3px_0px_rgba(0,0,0,1)] -mt-2">
              MAKER
            </h1>
            <p className="mt-4 text-gray-700 font-bold text-sm italic bg-yellow-200 inline-block px-2 py-1 border-2 border-black rotate-[-2deg]">
              "Not Famous. Yet."
            </p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={handleRandomize}
              disabled={isGenerating}
              className="w-full bg-green-500 hover:bg-green-400 text-white text-2xl py-4 px-6 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all uppercase"
            >
              {isGenerating ? 'Scouting...' : 'Randomize Camper'}
            </button>

            <button 
              onClick={handleDownload}
              className="w-full bg-blue-500 hover:bg-blue-400 text-white text-xl py-3 px-6 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all uppercase flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              Download HD
            </button>
          </div>

          <div className="mt-8 p-4 bg-yellow-100 border-2 border-black border-dashed text-xs text-gray-600">
            <strong>Stats:</strong>
            <ul className="mt-2 space-y-1 list-disc pl-4">
              <li>5000x5000 PNG Output</li>
              <li>Transparent Background</li>
              <li>1000+ Combinations</li>
              <li>100% Client-Side Generation</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;
