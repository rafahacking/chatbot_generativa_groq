import React, { useState } from 'react';

function Support() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Como funciona o chatbot?",
      answer: "O chatbot utiliza inteligência artificial para compreender suas perguntas e fornecer respostas precisas. Basta clicar no ícone do robô no canto inferior direito, digitar sua mensagem e aguardar a resposta. O sistema processa a solicitação em tempo real utilizando o modelo LLaMA 3.3 da Groq.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      )
    },
    {
      question: "O chatbot está disponível 24 horas?",
      answer: "Sim, o assistente virtual está disponível 24 horas por dia, 7 dias por semana. Você pode acessar o serviço a qualquer momento, sem restrições de horário. O sistema opera de forma automatizada, garantindo respostas imediatas independentemente do dia ou hora.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      question: "Como entro em contato com o suporte humano?",
      answer: "Para falar com nossa equipe de suporte, acesse a página \"Entrar em Contato\" através do menu de navegação. Preencha o formulário com seus dados e descreva sua solicitação. Nossa equipe analisará sua mensagem e retornará o contato através do e-mail informado no prazo de até 48 horas úteis.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      )
    },
    {
      question: "Quais tipos de perguntas posso fazer?",
      answer: "Você pode fazer qualquer tipo de pergunta! O assistente virtual está preparado para responder dúvidas gerais, fornecer informações sobre produtos e serviços, ajudar com problemas técnicos e muito mais. Quanto mais específica for sua pergunta, melhor será a resposta.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      question: "O chatbot armazena minhas conversas?",
      answer: "As conversas são processadas em tempo real e não são armazenadas permanentemente. Priorizamos sua privacidade e segurança. Cada sessão de chat é independente, garantindo que suas informações permaneçam confidenciais.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    }
  ];

  return (
    <div className="text-white">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Central de Suporte
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Confira as perguntas mais frequentes e suas respectivas respostas.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-white/10"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-5 flex items-center justify-between text-left transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  {faq.icon}
                </div>
                <h3 className="text-xl font-semibold">{faq.question}</h3>
              </div>
              <svg
                className={`w-6 h-6 transition-transform duration-300 flex-shrink-0 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'max-h-96' : 'max-h-0'
              }`}
            >
              <div className="px-6 pb-6 pl-22">
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 rounded-2xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-4">Ainda tem dúvidas?</h3>
        <p className="text-gray-300 mb-6">
          Nossa equipe está pronta para ajudar! Entre em contato conosco.
        </p>
        <button className="btn-primary inline-flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Falar com Suporte
        </button>
      </div>
    </div>
  );
}

export default Support;