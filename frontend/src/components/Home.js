import React from 'react';

function Home() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Atendimento Automatizado",
      description: "Respostas instantâneas para suas dúvidas através do assistente virtual."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Disponibilidade Total",
      description: "Acesso ao chatbot a qualquer momento, sem restrições de horário."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "IA Avançada",
      description: "Utilização do modelo LLaMA 3.3 para compreensão e respostas precisas."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      title: "Interface Intuitiva",
      description: "Design moderno e responsivo para facilitar a navegação."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: "Suporte Técnico",
      description: "Seção dedicada com perguntas frequentes e orientações."
    }
  ];

  return (
    <div className="text-white">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Assistente Virtual Inteligente
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Bem-vindo à plataforma de atendimento automatizado com inteligência artificial. Nossa solução oferece suporte completo através de um chatbot integrado, disponível 24 horas por dia.
        </p>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-8 text-center">Funcionalidades do Sistema</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Novo componente para Cases de Sucesso e Como Utilizar
export function HomeContinuation() {
  return (
    <div className="text-white">
      {/* Seção de Cases de Sucesso */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-4 text-center">Empresas que Transformaram seu Atendimento com IA</h2>
        <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto">
          Grandes empresas já utilizam chatbots com inteligência artificial para otimizar processos, reduzir custos e melhorar a experiência do cliente.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Case 1: Magazine Luiza */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/50 transition-all duration-300">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="https://logo.clearbit.com/magazineluiza.com.br" 
                alt="Magazine Luiza" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-xl font-bold text-white">Magazine Luiza</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white text-center">Lu - Assistente Virtual</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              A Lu atende milhões de clientes diariamente, auxiliando em dúvidas sobre produtos, rastreamento de pedidos e suporte técnico. Reduziu em 70% o tempo de espera no atendimento.
            </p>
          </div>

          {/* Case 2: Banco Bradesco */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/50 transition-all duration-300">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="https://logo.clearbit.com/bradesco.com.br" 
                alt="Bradesco" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-xl font-bold text-white">Bradesco</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white text-center">BIA - Bradesco Inteligência Artificial</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              A BIA realiza mais de 1 milhão de atendimentos por mês, auxiliando clientes com consultas bancárias, investimentos e serviços financeiros, com 95% de satisfação.
            </p>
          </div>

          {/* Case 3: Natura */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/50 transition-all duration-300">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="/logo/logo_natura.png" 
                alt="Natura" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-xl font-bold text-white">Natura</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white text-center">Nat - Consultora Virtual</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              A Nat auxilia consultoras e clientes com informações sobre produtos, dicas de beleza e pedidos. Aumentou em 40% a conversão de vendas através do WhatsApp.
            </p>
          </div>

          {/* Case 4: iFood */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/50 transition-all duration-300">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="https://logo.clearbit.com/ifood.com.br" 
                alt="iFood" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-xl font-bold text-white">iFood</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white text-center">Assistente de Pedidos</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              O chatbot do iFood resolve 80% das solicitações automaticamente, incluindo status de pedidos, problemas com entrega e reembolsos, atendendo 24/7.
            </p>
          </div>

          {/* Case 5: Vivo */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/50 transition-all duration-300">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="https://logo.clearbit.com/vivo.com.br" 
                alt="Vivo" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-xl font-bold text-white">Vivo</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white text-center">Aura - Assistente Virtual</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              A Aura atende clientes com dúvidas sobre planos, faturas, recarga e suporte técnico. Processa mais de 5 milhões de interações mensais com IA avançada.
            </p>
          </div>

          {/* Case 6: Americanas */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/50 transition-all duration-300">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="https://logo.clearbit.com/americanas.com.br" 
                alt="Americanas" 
                className="w-18 h-18 object-contain"
              />
              <span className="text-xl font-bold text-white">Americanas</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white text-center">Chatbot de Atendimento</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              Automatiza atendimento de dúvidas sobre produtos, trocas, devoluções e rastreamento. Reduziu custos operacionais em 60% e melhorou NPS em 25 pontos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;