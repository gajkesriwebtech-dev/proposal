import React, { useState, useEffect, useCallback, useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import * as Slides from './components/Slides';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [scale, setScale] = useState(1);
  const totalSlides = 8;
  
  const slideRef = useRef<HTMLDivElement>(null);

  const updateScale = useCallback(() => {
    if (isExporting) {
      setScale(1);
      return;
    }
    const padding = window.innerWidth < 768 ? 20 : 60;
    const availableW = window.innerWidth - padding;
    const availableH = window.innerHeight - (window.innerWidth < 768 ? 200 : 180);
    
    const scaleW = availableW / 1920;
    const scaleH = availableH / 1080;
    setScale(Math.min(scaleW, scaleH, 1)); 
  }, [isExporting]);

  useEffect(() => {
    window.addEventListener('resize', updateScale);
    updateScale();
    return () => window.removeEventListener('resize', updateScale);
  }, [updateScale]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isExporting) return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        e.preventDefault();
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, isExporting]);

  const exportPDF = async () => {
    if (isExporting) return;
    
    setIsExporting(true);
    setExportProgress(0);
    document.body.classList.add('is-exporting');

    try {
      // 1920x1080 Landscape
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1920, 1080],
        hotfixes: ['px_scaling']
      });

      const originalSlide = currentSlide;

      for (let i = 0; i < totalSlides; i++) {
        setCurrentSlide(i);
        setExportProgress(Math.round(((i + 1) / totalSlides) * 100));
        
        // Wait for slide transition and font rendering
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const images = Array.from(document.querySelectorAll('img'));
        await Promise.all(images.map(img => {
          if (img.complete) return Promise.resolve();
          return img.decode().catch(() => {});
        }));

        if (slideRef.current) {
          const canvas = await html2canvas(slideRef.current, {
            scale: 2, // Higher quality
            useCORS: true,
            allowTaint: false,
            backgroundColor: '#0a192f',
            logging: false,
            width: 1920,
            height: 1080,
            onclone: (clonedDoc: Document) => {
              const root = clonedDoc.getElementById('slide-content-root');
              if (root) {
                root.style.width = '1920px';
                root.style.height = '1080px';
                root.style.transform = 'none';
                root.style.margin = '0';
                root.style.padding = '0';
                root.style.display = 'flex';
              }
              const blurredElements = clonedDoc.querySelectorAll('[class*="backdrop-blur"]');
              blurredElements.forEach((el: any) => {
                el.style.backdropFilter = 'none';
                el.style.backgroundColor = 'rgba(0, 0, 0, 0.95)'; 
              });
            }
          });

          const imgData = canvas.toDataURL('image/jpeg', 1.0);
          if (i > 0) pdf.addPage([1920, 1080], 'landscape');
          pdf.addImage(imgData, 'JPEG', 0, 0, 1920, 1080, undefined, 'FAST');
        }
      }

      pdf.save('Maruti_Suzuki_GKWebTech_Proposal.pdf');
      setCurrentSlide(originalSlide);
    } catch (err) {
      console.error("PDF Export Failure:", err);
      alert("Presentation export failed. Please check your internet connection and try again.");
    } finally {
      document.body.classList.remove('is-exporting');
      setIsExporting(false);
      setExportProgress(0);
      updateScale();
    }
  };

  const renderSlide = (index: number) => {
    const slideComponents = [
      Slides.Slide1,
      Slides.Slide2,
      Slides.Slide3,
      Slides.Slide6,
      Slides.Slide7,
      Slides.Slide8,
      Slides.Slide9,
      Slides.Slide10
    ];
    const Component = slideComponents[index] || Slides.Slide1;
    return <Component />;
  };

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#0a192f] flex flex-col items-center justify-center font-sans">
      {isExporting && (
        <div className="absolute inset-0 z-[1000] bg-[#0a192f] flex flex-col items-center justify-center text-white p-6">
          <div className="text-center space-y-8 w-full max-w-md px-4">
            <div className="relative w-40 h-40 mx-auto">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/10" />
                <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="283" style={{ strokeDashoffset: `${283 - (283 * exportProgress) / 100}` }} className="text-teal-400 transition-all duration-500 ease-out shadow-[0_0_20px_rgba(45,212,191,0.6)]" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display font-bold text-3xl">{exportProgress}%</span>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-display font-bold tracking-tight uppercase">Processing Slide {currentSlide + 1}</h2>
              <p className="text-slate-500 font-mono text-xs tracking-[0.4em] uppercase">Generating High-Fidelity Capture</p>
            </div>
          </div>
        </div>
      )}

      {/* Presentation Container */}
      <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
        <div 
          ref={slideRef}
          id="slide-content-root"
          className="bg-black shadow-[0_0_100px_rgba(0,0,0,0.8)] origin-center transition-transform duration-300"
          style={{ 
            width: '1920px', 
            height: '1080px',
            transform: isExporting ? 'none' : `scale(${scale})`,
            flexShrink: 0
          }}
        >
          {renderSlide(currentSlide)}
        </div>
      </div>

      {!isExporting && (
        <>
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-white/5 z-50">
            <div className="h-full bg-teal-500 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(20,184,166,0.6)]" style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}></div>
          </div>

          {/* Responsive Controls */}
          <div className="w-full p-6 md:p-10 bg-gradient-to-t from-[#0a192f] via-[#0a192f]/90 to-transparent flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0 z-50">
            <div className="flex items-center bg-black/50 backdrop-blur-2xl rounded-full border border-white/10 p-1 shadow-3xl order-2 md:order-1">
              <button onClick={prevSlide} className={`p-4 md:p-5 rounded-full text-white hover:bg-white/10 transition-all ${currentSlide === 0 ? 'opacity-20 cursor-not-allowed' : 'active:scale-90'}`} disabled={currentSlide === 0}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <div className="flex items-center px-6 md:px-10 min-w-[100px] md:min-w-[150px] justify-center">
                <span className="text-teal-400 font-bold text-2xl md:text-3xl font-display">{currentSlide + 1}</span>
                <span className="text-slate-600 text-lg mx-3 font-medium">/</span>
                <span className="text-slate-600 text-lg md:text-xl font-display font-medium">{totalSlides}</span>
              </div>
              <button onClick={nextSlide} className={`p-4 md:p-5 rounded-full text-white hover:bg-white/10 transition-all ${currentSlide === totalSlides - 1 ? 'opacity-20 cursor-not-allowed' : 'active:scale-90'}`} disabled={currentSlide === totalSlides - 1}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>

            <button onClick={exportPDF} className="group w-full md:w-auto px-10 py-5 rounded-full bg-teal-500 text-black font-black text-sm uppercase tracking-[0.2em] hover:bg-teal-400 transition-all shadow-[0_20px_40px_rgba(20,184,166,0.2)] active:scale-95 flex items-center justify-center gap-4 order-1 md:order-2">
              <svg className="w-6 h-6 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Download PDF Proposal
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default App;