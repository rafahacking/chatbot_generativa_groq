import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

function ChatBot({ setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Olá! 👋 Sou seu assistente virtual. Como posso ajudar você hoje?', isUser: false }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setMessages(prev => [...prev, { text: userMessage, isUser: true }]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Envia contador de mensagens para o backend
      const response = await axios.post('http://localhost:8000/api/chat/', {
        mensagem: userMessage,
        contador_mensagens: messages.length  // Conta total de mensagens na conversa
      });

      const botResponse = response.data.resposta || response.data.erro;
      const tipo = response.data.tipo;

      setMessages(prev => [...prev, { text: botResponse, isUser: false }]);

      if (tipo === 'suporte') {
        setTimeout(() => {
          setCurrentPage('support');
          setIsOpen(false);
        }, 2000);
      } else if (tipo === 'contato') {
        setTimeout(() => {
          setCurrentPage('contact');
          setIsOpen(false);
        }, 2000);
      }
    } catch (error) {
      console.error('Erro detalhado:', error);
      let errorMessage = 'Erro ao conectar com o servidor. Tente novamente.';
      
      if (error.response) {
        // Servidor respondeu com erro
        errorMessage = error.response.data.erro || error.response.data.resposta || errorMessage;
      } else if (error.request) {
        // Requisição foi feita mas não houve resposta
        errorMessage = 'Servidor não está respondendo. Verifique se o Django está rodando na porta 8000.';
      }
      
      setMessages(prev => [...prev, { 
        text: errorMessage, 
        isUser: false 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full shadow-2xl hover:shadow-indigo-500/50 hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center group overflow-hidden"
      >
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Overlay roxo fraco */}
          <div className="absolute inset-0 bg-purple-600/20 pointer-events-none"></div>
          <img 
            src="/logo/robot.png" 
            alt="AI Assistant" 
            className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300 relative z-10"
          />
        </div>
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[450px] h-[550px] glass-card flex flex-col overflow-hidden z-40 animate-slide-up shadow-2xl">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center overflow-hidden relative">
                {/* Overlay roxo fraco */}
                <div className="absolute inset-0 bg-purple-600/20 pointer-events-none"></div>
                <img 
                  src="/logo/robot.png" 
                  alt="AI Assistant" 
                  className="w-7 h-7 object-contain relative z-10"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">AI Assistant</h3>
                <p className="text-white/70 text-sm">Online agora</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white hover:bg-white/20 rounded-lg p-2 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-900/50 to-slate-900/80">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.isUser
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                      : 'bg-white/10 text-white backdrop-blur-sm border border-white/20'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3">
                  <div className="flex gap-2">
                    <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                    <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-slate-900/80 border-t border-white/10">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua mensagem..."
                disabled={isLoading}
                className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 disabled:opacity-50"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl px-6 py-3 font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;