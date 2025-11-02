import React, { useState, useRef, useEffect } from 'react';

function VideoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const carouselRef = useRef(null);

  const fullText = 'QUER SABER COMO A INTELIGÊNCIA ARTIFICIAL PODE AJUDAR A SUA EMPRESA?';

  // Efeito de digitação e apagar (apenas uma vez)
  useEffect(() => {
    let currentCharIndex = 0;
    let typingInterval;
    let initialDelay;

    // Fase 1: Digitando
    if (isTyping) {
      // Delay de 1 segundo antes de começar a digitar
      initialDelay = setTimeout(() => {
        typingInterval = setInterval(() => {
          if (currentCharIndex < fullText.length) {
            setDisplayedText(fullText.substring(0, currentCharIndex + 1));
            currentCharIndex++;
          } else {
            clearInterval(typingInterval);
            // Esperar 3 segundos antes de começar a apagar
            setTimeout(() => {
              setIsTyping(false);
            }, 3000);
          }
        }, 35); // Velocidade de digitação
      }, 1000); // Delay inicial de 1 segundo
    } 
    // Fase 2: Apagando
    else {
      currentCharIndex = fullText.length;
      typingInterval = setInterval(() => {
        if (currentCharIndex > 0) {
          setDisplayedText(fullText.substring(0, currentCharIndex - 1));
          currentCharIndex--;
        } else {
          clearInterval(typingInterval);
          // NÃO reinicia - para após apagar
        }
      }, 30); // Velocidade de apagar
    }

    return () => {
      clearInterval(typingInterval);
      clearTimeout(initialDelay);
    };
  }, [isTyping]);

  const videos = [
    '/video/video1.mp4',
    '/video/video2.mp4',
    '/video/video3.mp4'
  ];

  const scrollToVideo = (index) => {
    setCurrentIndex(index);
    const carousel = carouselRef.current;
    if (carousel) {
      const videoWidth = carousel.offsetWidth;
      carousel.scrollTo({
        left: videoWidth * index,
        behavior: 'smooth'
      });
    }
  };

  const handlePrev = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : videos.length - 1;
    scrollToVideo(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex < videos.length - 1 ? currentIndex + 1 : 0;
    scrollToVideo(newIndex);
  };

  return (
    <div className="relative w-full mb-8 group">
      {/* Container do Carrossel */}
      <div 
        ref={carouselRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {videos.map((video, index) => (
          <div 
            key={index}
            className="min-w-full snap-center"
          >
            <div className="relative w-full overflow-hidden">
              <video
                className="w-full h-[400px] object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src={video} type="video/mp4" />
                Seu navegador não suporta vídeos.
              </video>
              
              {/* Overlay roxo transparente para combinar com o fundo */}
              <div className="absolute inset-0 bg-purple-600/50 pointer-events-none"></div>
              
              {/* Gradiente adicional para suavizar */}
              <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-purple-900/30 pointer-events-none"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Texto animado sobre os vídeos */}
      <div className="absolute top-1/2 left-12 md:left-20 -translate-y-1/2 z-20">
        <div 
          className="text-2xl md:text-4xl font-bold text-left max-w-2xl leading-relaxed"
          style={{ 
            color: '#e9dbf7ff',
            fontFamily: '"Consolas", "Monaco", "Courier New", monospace',
            textShadow: '4px 4px 16px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,0.9), -3px -3px 12px rgba(0,0,0,0.8), 2px 2px 8px rgba(0,0,0,1), 0 0 60px rgba(0,0,0,0.6)',
            minHeight: '12rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start'
          }}>
          <span>
            {displayedText}
            {displayedText && <span className="animate-pulse">|</span>}
          </span>
        </div>
      </div>

      {/* Botão Anterior */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Botão Próximo */}
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Indicadores (dots) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {videos.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToVideo(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentIndex === index 
                ? 'bg-white w-8' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default VideoCarousel;
