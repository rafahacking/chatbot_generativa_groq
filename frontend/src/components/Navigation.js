import React from 'react';

function Navigation({ currentPage, setCurrentPage }) {
  const NavButton = ({ page, label, icon }) => (
    <button
      onClick={() => setCurrentPage(page)}
      className={`
        group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300
        ${currentPage === page
          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/50'
          : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
        }
        transform hover:scale-105 hover:shadow-xl
      `}
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
    </button>
  );

  return (
    <nav className="container mx-auto px-4 pt-6 pb-4 max-w-7xl">
      <div className="glass-card p-4">
        <div className="flex flex-wrap gap-4 justify-center md:justify-start items-center">
          <div className="flex items-center gap-3 mr-auto">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white hidden md:block">AI Assistant</h1>
          </div>
          
          <NavButton 
            page="home" 
            label="Início"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>}
          />
          <NavButton 
            page="contact" 
            label="Contato"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
          />
          <NavButton 
            page="support" 
            label="Suporte"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
          />
        </div>
      </div>
    </nav>
  );
}

export default Navigation;