import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: React.ReactNode;
  showBack?: boolean;
  onBack?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, title, showBack, onBack }) => {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-stone-200 font-sans">
      {/* Header */}
      <header className="bg-augusta-green text-white px-5 py-4 sticky top-0 z-50 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             {showBack && (
              <button onClick={onBack} className="text-white/80 hover:text-white transition-colors -ml-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
            )}
            <div className="flex flex-col">
               <h1 className="text-lg font-bold tracking-tight text-white leading-none mb-0.5">전설의 AI 골프 코치</h1>
               <span className="text-[10px] font-medium tracking-wide text-augusta-yellow opacity-90">주머니 속 마스터스</span>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-augusta-yellow"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {title && (
          <div className="bg-white px-6 py-4 border-b border-stone-100 sticky top-0 z-10">
            <h2 className="text-xl font-bold text-augusta-green tracking-tight">{title}</h2>
          </div>
        )}
        <div className="p-0">
          {children}
        </div>
      </main>

       {/* Footer/Branding */}
       <footer className="bg-stone-50 py-8 px-6 text-center border-t border-stone-100">
         <div className="flex flex-col items-center gap-3">
             <p className="text-[10px] text-stone-400 font-medium uppercase tracking-wider">Powered by Google Gemini Vision AI</p>
             <div className="h-px w-6 bg-stone-200"></div>
             <p className="text-[11px] text-stone-500 font-medium tracking-wide font-sans">
                made by. <span className="text-augusta-green font-bold">NuGuNa Ai</span>. Ellie Kim
             </p>
         </div>
       </footer>
    </div>
  );
};