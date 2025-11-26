import React, { useState } from 'react';
import { MOCK_LEADS } from './constants';
import { Lead } from './types';
import Dashboard from './components/Dashboard';
import Kanban from './components/Kanban';
import { LayoutDashboard, KanbanSquare, Sparkles } from './components/Icons';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'kanban'>('dashboard');
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);

  return (
    <div className="flex h-screen bg-background text-slate-100 font-sans selection:bg-accent selection:text-black overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-surface/50 flex flex-col backdrop-blur-md">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/20">
            L
          </div>
          <span className="font-bold text-lg tracking-tight text-white">Infinity Core</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              currentView === 'dashboard'
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Inteligência</span>
          </button>

          <button
            onClick={() => setCurrentView('kanban')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              currentView === 'kanban'
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <KanbanSquare size={20} />
            <span className="font-medium">Pipeline CRM</span>
          </button>
        </nav>

        <div className="p-4 mt-auto">
          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-900 to-purple-900 border border-white/10">
            <div className="flex items-center gap-2 mb-2 text-accent">
              <Sparkles size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Gemini Pro</span>
            </div>
            <p className="text-xs text-gray-300 mb-3">Sua IA está ativa e monitorando 24/7 o seu pipeline.</p>
            <div className="text-[10px] text-gray-500">v2.5 Flash Model</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl"></div>
        </div>

        {/* Content Area */}
        <div className="relative z-10 flex-1 overflow-y-auto">
          {currentView === 'dashboard' ? (
            <Dashboard leads={leads} />
          ) : (
            <Kanban leads={leads} setLeads={setLeads} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
