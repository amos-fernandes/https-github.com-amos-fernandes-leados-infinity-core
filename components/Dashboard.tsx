import React, { useEffect, useState } from 'react';
import { Lead, LeadStatus, AIInsight } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, AreaChart, Area, CartesianGrid } from 'recharts';
import { BrainCircuit, Sparkles, TrendingUp, DollarSign } from './Icons';
import { analyzePipeline } from '../services/geminiService';

interface DashboardProps {
  leads: Lead[];
}

const Dashboard: React.FC<DashboardProps> = ({ leads }) => {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoadingAI(true);
      const results = await analyzePipeline(leads);
      setInsights(results);
      setLoadingAI(false);
    };
    if (leads.length > 0) fetchInsights();
  }, [leads]);

  // Metrics Calculation
  const totalValue = leads.reduce((acc, curr) => acc + curr.value, 0);
  const totalWon = leads.filter(l => l.status === LeadStatus.WON).reduce((acc, curr) => acc + curr.value, 0);
  const conversionRate = leads.length ? (leads.filter(l => l.status === LeadStatus.WON).length / leads.length) * 100 : 0;
  
  // Chart Data Preparation
  const statusData = Object.values(LeadStatus).map(status => ({
    name: status,
    value: leads.filter(l => l.status === status).length,
    revenue: leads.filter(l => l.status === status).reduce((acc, curr) => acc + curr.value, 0)
  })).filter(d => d.value > 0);

  const colors = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#10b981', '#3b82f6', '#f59e0b'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-gray-700 p-2 rounded shadow-xl text-xs">
          <p className="font-bold text-gray-200">{label}</p>
          <p className="text-primary">{`Qtd: ${payload[0].value}`}</p>
          {payload[1] && <p className="text-emerald-400">{`R$: ${payload[1].value.toLocaleString('pt-BR')}`}</p>}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <BrainCircuit className="text-accent" />
          Inteligência de Negócios
        </h1>
        <p className="text-gray-400 mt-2">Visão geral estratégica baseada em dados e IA.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 bg-primary/20 w-24 h-24 rounded-full blur-2xl group-hover:bg-primary/30 transition-all"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-400 text-sm font-medium">Receita Projetada</p>
              <h3 className="text-3xl font-bold text-white mt-1">R$ {totalValue.toLocaleString('pt-BR')}</h3>
            </div>
            <div className="p-2 bg-primary/20 rounded-lg text-primary">
              <DollarSign />
            </div>
          </div>
          <div className="text-sm text-emerald-400 flex items-center gap-1">
            <TrendingUp size={16} /> +12.5% vs mês anterior
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 bg-emerald-500/20 w-24 h-24 rounded-full blur-2xl group-hover:bg-emerald-500/30 transition-all"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-400 text-sm font-medium">Receita Fechada</p>
              <h3 className="text-3xl font-bold text-white mt-1">R$ {totalWon.toLocaleString('pt-BR')}</h3>
            </div>
            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500">
              <Sparkles />
            </div>
          </div>
          <div className="w-full bg-gray-700 h-1.5 rounded-full mt-2">
            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${(totalWon/totalValue)*100}%` }}></div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 bg-secondary/20 w-24 h-24 rounded-full blur-2xl group-hover:bg-secondary/30 transition-all"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-400 text-sm font-medium">Taxa de Conversão</p>
              <h3 className="text-3xl font-bold text-white mt-1">{conversionRate.toFixed(1)}%</h3>
            </div>
            <div className="p-2 bg-secondary/20 rounded-lg text-secondary">
              <TrendingUp />
            </div>
          </div>
          <p className="text-sm text-gray-400">Baseado em {leads.length} leads totais</p>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-accent">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="text-accent" />
            Insights do Gemini AI
          </h2>
          {loadingAI && <span className="text-xs text-accent animate-pulse">Analisando dados...</span>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.length > 0 ? insights.map((insight, idx) => (
            <div key={idx} className="bg-surface/50 p-4 rounded-xl border border-white/5 hover:border-accent/30 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-2 h-2 rounded-full ${insight.type === 'opportunity' ? 'bg-emerald-500' : insight.type === 'warning' ? 'bg-red-500' : 'bg-blue-500'}`}></span>
                <h4 className="font-semibold text-gray-200">{insight.title}</h4>
              </div>
              <p className="text-sm text-gray-400">{insight.description}</p>
            </div>
          )) : (
            <p className="text-gray-500 text-sm col-span-3">Aguardando dados suficientes para análise...</p>
          )}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-96">
        <div className="glass-panel p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-semibold text-gray-200 mb-6">Volume por Estágio</h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-semibold text-gray-200 mb-6">Pipeline de Receita (Funil)</h3>
          <div className="flex-1 w-full min-h-0">
             <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statusData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `R$${val/1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#22d3ee" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
