import React, { useState } from 'react';
import { Lead, LeadStatus, COLUMNS } from '../types';
import { Plus, Sparkles } from './Icons';
import { scoreLeadAI } from '../services/geminiService';

interface KanbanProps {
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
}

const Kanban: React.FC<KanbanProps> = ({ leads, setLeads }) => {
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedLeadId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, status: LeadStatus) => {
    e.preventDefault();
    if (draggedLeadId) {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === draggedLeadId ? { ...lead, status } : lead
        )
      );
      setDraggedLeadId(null);
    }
  };

  const handleAIScore = async (leadId: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    // Optimistic UI update or loading state could go here
    const { score, summary } = await scoreLeadAI(lead);
    
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, aiScore: score, aiSummary: summary } : l));
  };

  return (
    <div className="h-full p-6 overflow-x-auto">
      <div className="flex gap-6 min-w-max h-full">
        {COLUMNS.map((column) => (
          <div
            key={column.id}
            className={`w-80 flex flex-col rounded-xl glass-panel border-t-4 ${column.color} transition-colors duration-300`}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            {/* Column Header */}
            <div className="p-4 flex justify-between items-center border-b border-white/5">
              <h3 className="font-semibold text-gray-200">{column.title}</h3>
              <span className="bg-surface px-2 py-0.5 rounded text-xs text-gray-400 font-mono">
                {leads.filter((l) => l.status === column.id).length}
              </span>
            </div>

            {/* Cards Container */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
              {leads
                .filter((lead) => lead.status === column.id)
                .map((lead) => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, lead.id)}
                    className="bg-surface p-4 rounded-lg border border-white/5 shadow-lg hover:border-primary/50 cursor-grab active:cursor-grabbing group relative transition-all hover:-translate-y-1"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-100">{lead.company}</h4>
                      <div className={`text-xs px-2 py-1 rounded-full ${lead.probability > 70 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-700 text-gray-400'}`}>
                        {lead.probability}%
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-400 mb-3">{lead.name}</p>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-mono text-gray-300">R$ {lead.value.toLocaleString('pt-BR')}</span>
                      <button 
                        onClick={() => handleAIScore(lead.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/10 rounded text-accent"
                        title="Analisar com Gemini"
                      >
                        <Sparkles size={14} />
                      </button>
                    </div>

                    {lead.aiScore !== undefined && (
                      <div className="mt-3 pt-3 border-t border-white/5">
                         <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] uppercase tracking-wider text-gray-500">Gemini Score</span>
                            <span className={`text-xs font-bold ${lead.aiScore > 75 ? 'text-emerald-400' : lead.aiScore > 40 ? 'text-yellow-400' : 'text-red-400'}`}>
                                {lead.aiScore}/100
                            </span>
                         </div>
                         <div className="w-full bg-gray-800 h-1 rounded-full">
                            <div className="h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" style={{ width: `${lead.aiScore}%`}}></div>
                         </div>
                         {lead.aiSummary && <p className="text-[10px] text-gray-400 mt-1 italic line-clamp-2">{lead.aiSummary}</p>}
                      </div>
                    )}
                  </div>
                ))}
            </div>

            {/* Quick Add Button */}
            <div className="p-3">
              <button className="w-full py-2 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors border border-dashed border-gray-700 hover:border-gray-500">
                <Plus size={16} /> Adicionar Lead
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kanban;
