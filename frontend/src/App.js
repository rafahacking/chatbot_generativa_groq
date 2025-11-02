import React, { useState, useEffect } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import VideoCarousel from './components/VideoCarousel';
import Home, { HomeContinuation } from './components/Home';
import Contact from './components/Contact';
import Support from './components/Support';
import ChatBot from './components/ChatBot';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const [isSecondContainerVisible, setIsSecondContainerVisible] = useState(false);
  const videoRef = React.useRef(null);
  const secondContainerRef = React.useRef(null);

  const fullText = 'PODE SER MAIS FÁCIL DO QUE VOCÊ PENSA';

  // Observador de scroll para detectar quando o vídeo fica visível
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVideoVisible) {
          setIsVideoVisible(true);
        }
      },
      { threshold: 0.3 } // Ativa quando 30% do vídeo está visível
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, [isVideoVisible]);

  // Observador de scroll para o segundo container
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isSecondContainerVisible) {
          setIsSecondContainerVisible(true);
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '-200px 0px -200px 0px' // Só ativa quando está bem dentro da viewport
      }
    );

    if (secondContainerRef.current) {
      observer.observe(secondContainerRef.current);
    }

    return () => {
      if (secondContainerRef.current) {
        observer.unobserve(secondContainerRef.current);
      }
    };
  }, [isSecondContainerVisible]);

  // Efeito de digitação e apagar (apenas uma vez, quando visível)
  useEffect(() => {
    if (!isVideoVisible) return; // Só inicia quando o vídeo está visível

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
  }, [isTyping, isVideoVisible]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {/* Carrossel de Vídeos - Apenas na Home */}
      {currentPage === 'home' && (
        <div className="w-full">
          <VideoCarousel />
        </div>
      )}
      
      {/* Primeiro container - Funcionalidades */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="glass-card p-8 md:p-12 animate-fade-in">
          {currentPage === 'home' && <Home />}
          {currentPage === 'contact' && <Contact />}
          {currentPage === 'support' && <Support />}
        </div>
      </div>

      {/* Vídeo intermediário (apenas na Home) */}
      {currentPage === 'home' && (
        <div ref={videoRef} className="w-full mb-8">
          <div className={`relative w-full overflow-hidden h-[400px] transition-opacity duration-1000 ${isVideoVisible ? 'opacity-100' : 'opacity-0'}`}>
            {isVideoVisible && (
              <>
                <video
                  className="w-full h-[400px] object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ playbackRate: 0.75 }}
                  onLoadedMetadata={(e) => { e.target.playbackRate = 0.5; }}
                >
                  <source src="/video/video4.mp4" type="video/mp4" />
                  Seu navegador não suporta vídeos.
                </video>
                
                {/* Overlay roxo transparente */}
                <div className="absolute inset-0 bg-purple-600/50 pointer-events-none"></div>
                
                {/* Gradiente adicional */}
                <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-purple-900/30 pointer-events-none"></div>
                
                {/* Texto sobre o vídeo */}
                <div className="absolute top-1/2 left-12 md:left-20 z-20" style={{ transform: 'translateY(-100%)' }}>
                  <div 
                    className="text-2xl md:text-4xl font-bold text-left max-w-xl leading-relaxed"
                    style={{ 
                      color: '#e9dbf7ff',
                      fontFamily: '"Consolas", "Monaco", "Courier New", monospace',
                      textShadow: '4px 4px 16px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,0.9), -3px -3px 12px rgba(0,0,0,0.8), 2px 2px 8px rgba(0,0,0,1), 0 0 60px rgba(0,0,0,0.6)'
                    }}>
                    <span>
                      {displayedText}
                      {displayedText && <span className="animate-pulse">|</span>}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Segundo container - Cases de Sucesso (apenas na Home) */}
      {currentPage === 'home' && (
        <div ref={secondContainerRef} className="container mx-auto px-4 pb-8 max-w-7xl flex-grow">
          <div className={`glass-card p-8 md:p-12 transition-opacity duration-1000 ${isSecondContainerVisible ? 'opacity-100' : 'opacity-0'}`}>
            <HomeContinuation />
          </div>
        </div>
      )}

      {/* Flex-grow para outras páginas */}
      {currentPage !== 'home' && <div className="flex-grow"></div>}

      <Footer />
      <ChatBot setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default App;