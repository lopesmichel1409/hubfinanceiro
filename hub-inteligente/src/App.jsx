import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  BarChart3, 
  FileText, 
  BrainCircuit, 
  LogOut, 
  Search,
  TrendingUp,
  AlertCircle,
  Loader2,
  Calendar,
  ChevronRight,
  Filter,
  Plus,
  Minus,
  Coins,
  Wallet,
  Receipt,
  Info,
  Layers
} from 'lucide-react';

// --- CONFIGURAÇÕES COM VARIÁVEIS DE AMBIENTE ---
const CONFIG = {
  SHEET_ID: import.meta.env.VITE_SHEET_ID || '1tDIlX2_3Fs5kvyU3OT7FLmR_s5o8UV9TJw_-qOgjNrg', 
  API_KEY: import.meta.env.VITE_GOOGLE_API_KEY || 'AIzaSyBeNduVK5ZaGK-Z3sPt1ASOGyoGus1ngIk',   
  AUTH_TOKEN: import.meta.env.VITE_AUTH_TOKEN || '', 
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY || '',
};

const MONTHS = [
  { id: 0, label: 'Janeiro 2026', startCol: 'C', endCol: 'E' },
  { id: 1, label: 'Fevereiro 2026', startCol: 'F', endCol: 'H' },
  { id: 2, label: 'Março 2026', startCol: 'I', endCol: 'K' },
  { id: 3, label: 'Abril 2026', startCol: 'L', endCol: 'N' },
  { id: 4, label: 'Maio 2026', startCol: 'O', endCol: 'Q' },
  { id: 5, label: 'Junho 2026', startCol: 'R', endCol: 'T' },
  { id: 6, label: 'Julho 2026', startCol: 'U', endCol: 'W' },
  { id: 7, label: 'Agosto 2026', startCol: 'X', endCol: 'Z' },
  { id: 8, label: 'Setembro 2026', startCol: 'AA', endCol: 'AC' },
  { id: 9, label: 'Outubro 2026', startCol: 'AD', endCol: 'AF' },
  { id: 10, label: 'Novembro 2026', startCol: 'AG', endCol: 'AI' },
  { id: 11, label: 'Dezembro 2026', startCol: 'AJ', endCol: 'AL' },
];

const LoginScreen = ({ onLogin }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'clinica2024') {
      onLogin(user);
    } else {
      setError('Acesso negado.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4 font-sans text-slate-800">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-12 border border-slate-800">
        <div className="text-center mb-10">
          <div className="bg-blue-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-200">
            <LayoutDashboard className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-slate-900">Portal da Sócia</h1>
          <p className="text-slate-400 mt-2 font-medium">Gestão Estratégica Odontológica</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="text" className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold placeholder:text-slate-300" value={user} onChange={(e) => setUser(e.target.value)} placeholder="Usuário" />
          <input type="password" className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold placeholder:text-slate-300" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Senha" />
          {error && <div className="text-red-500 text-xs text-center font-black animate-bounce">{error}</div>}
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-lg active:scale-95 uppercase tracking-widest text-xs">Acessar Dashboard</button>
        </form>
      </div>
    </div>
  );
};

const App = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(0); 
  const [data, setData] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (authenticated) fetchData();
  }, [authenticated, selectedMonth]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const headers = CONFIG.AUTH_TOKEN ? { 'Authorization': `Bearer ${CONFIG.AUTH_TOKEN}` } : {};
      const monthConfig = MONTHS.find(m => m.id === selectedMonth);

      const ranges = [
        "Início!E11", "Início!E18", "Início!E25", "Início!E32", 
        `Fluxo de Caixa!B1:B112`, 
        `Fluxo de Caixa!${monthConfig.startCol}1:${monthConfig.endCol}112`, 
        "Extrato de Movimentações!B2:T500"
      ];
      
      const encodedRanges = ranges.map(encodeURIComponent);
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${CONFIG.SHEET_ID}/values:batchGet?ranges=${encodedRanges.join('&ranges=')}&key=${CONFIG.API_KEY}`;
      
      const response = await fetch(url, { headers });
      const result = await response.json();

      if (result.valueRanges) {
        const rangesData = result.valueRanges;
        
        const parseMoney = (val) => {
            if (val === undefined || val === null || val === '') return 0;
            let s = val.toString().trim();
            const isParentheses = s.startsWith('(') && s.endsWith(')');
            if (isParentheses) {
                s = '-' + s.substring(1, s.length - 1);
            }
            let clean = s.replace(/[R$\s.]/g, '').replace(',', '.');
            const num = parseFloat(clean);
            return isNaN(num) ? 0 : num;
        };

        const catsRaw = rangesData[4]?.values || [];
        const valuesRaw = rangesData[5]?.values || [];

        const getRowData = (rowNum, level = 0) => {
          const idx = rowNum - 1;
          const name = (catsRaw[idx] && catsRaw[idx][0]) ? catsRaw[idx][0] : "---";
          const rowValues = (valuesRaw[idx]) ? valuesRaw[idx] : [];
          return {
            row: rowNum,
            level: level,
            categoria: name.trim(),
            planejado: parseMoney(rowValues[0]),
            realizado: parseMoney(rowValues[1]),
            percent: parseFloat(rowValues[2]?.toString().replace('%', '').replace(',', '.')) || 0,
          };
        };

        const receitas = [
          getRowData(7, 0), getRowData(8, 1), getRowData(14, 1), 
          getRowData(17, 1), getRowData(18, 2), getRowData(38, 2), 
          getRowData(42, 2), getRowData(43, 2),
        ];

        const despesas = [
          getRowData(45, 0), getRowData(46, 1), getRowData(52, 1), 
          getRowData(57, 1), getRowData(58, 2), getRowData(67, 2),
          getRowData(81, 2), getRowData(92, 2), getRowData(96, 2),
          getRowData(99, 2), getRowData(103, 2), getRowData(108, 2),
        ];

        const resumo = {
          saldoAnterior: parseMoney(valuesRaw[5]?.[1]), 
          geracaoCaixa: getRowData(110, 0),
          saldoFinal: getRowData(112, 0),
        };

        const extratoRaw = rangesData[6]?.values || [];
        const extratoProcessed = extratoRaw
          .filter(row => {
            const dateStr = row[0];
            if (!dateStr) return false;
            const parts = dateStr.split('/');
            if (parts.length < 2) return false;
            const monthIdx = parseInt(parts[1]) - 1;
            return monthIdx === selectedMonth;
          })
          .map(row => ({
            data: row[0],
            nome: row[4],
            categoria: row[5],
            descricao: row[6],
            valorOriginal: parseMoney(row[7]),
            contaBancaria: row[8],
            valorReal: parseMoney(row[16]),
            saldoAtualizado: parseMoney(row[17]),
            situacao: row[18]
          }));

        setData({
          saldos: [
            { banco: 'Conta Corrente Bradesco', valor: parseMoney(rangesData[0]?.values?.[0]?.[0]) },
            { banco: 'Valor de Cartão de Crédito', valor: parseMoney(rangesData[1]?.values?.[0]?.[0]) },
            { banco: 'Saldo da Conta Corrente Stone', valor: parseMoney(rangesData[2]?.values?.[0]?.[0]) },
            { banco: 'Recebimento Cobre Fácil', valor: parseMoney(rangesData[3]?.values?.[0]?.[0]) }
          ],
          fluxoReceitas: receitas,
          fluxoDespesas: despesas,
          resumo: resumo,
          transacoes: extratoProcessed
        });
      }
    } catch (error) {
      console.error("Erro na busca de dados:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateAIAnalysis = async () => {
    setIsAnalyzing(true);
    const apiKey = CONFIG.GEMINI_API_KEY;
    const systemPrompt = "Você é um mentor financeiro simples e acolhedor para donas de clínica odontológica. Use linguagem fácil.";
    const userQuery = `Mês: ${MONTHS[selectedMonth].label}. Geração de Caixa: ${data.resumo.geracaoCaixa.realizado}. Receitas totais: ${data.fluxoReceitas[0].realizado}. Despesas totais: ${data.fluxoDespesas[0].realizado}.`;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: userQuery }] }], systemInstruction: { parts: [{ text: systemPrompt }] } })
      });
      const result = await response.json();
      setAiAnalysis(result.candidates?.[0]?.content?.parts?.[0]?.text || "Erro na análise.");
    } catch (e) {
      setAiAnalysis("Erro na IA.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!authenticated) return <LoginScreen onLogin={() => setAuthenticated(true)} />;

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800 overflow-hidden">
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col shadow-sm">
        <div className="p-8 border-b border-slate-100">
          <div className="flex items-center gap-3 text-blue-600">
            <LayoutDashboard />
            <span className="font-black text-xl tracking-tight text-slate-800 uppercase italic">Gestão DOC</span>
          </div>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          <NavItem icon={<BarChart3 />} label="Resumo Financeiro" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <NavItem icon={<TrendingUp />} label="Contas do Mês" active={activeTab === 'cashflow'} onClick={() => setActiveTab('cashflow')} />
          <NavItem icon={<FileText />} label="Histórico Detalhado" active={activeTab === 'transactions'} onClick={() => setActiveTab('transactions')} />
          <NavItem icon={<BrainCircuit />} label="Conselhos IA" active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} />
        </nav>
        <div className="p-6 border-t bg-slate-50">
          <button onClick={() => setAuthenticated(false)} className="w-full flex items-center gap-3 text-slate-400 hover:text-red-500 font-bold transition-all"><LogOut /> Sair</button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-10 py-6 border-b flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight tracking-tighter uppercase italic">Portal Estratégico</h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                <Calendar className="w-3 h-3" />
                {MONTHS[selectedMonth].label}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <select value={selectedMonth} onChange={(e) => setSelectedMonth(parseInt(e.target.value))} className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 outline-none shadow-sm focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer">
              {MONTHS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
            </select>
            <button onClick={fetchData} className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-black hover:bg-blue-700 shadow-lg transition-all active:scale-95 flex items-center gap-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Coins className="w-4 h-4" />}
              {loading ? 'Buscando...' : 'Sincronizar'}
            </button>
          </div>
        </header>

        <div className="p-10 max-w-7xl mx-auto">
          {loading ? (
             <div className="h-96 flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-blue-200" /></div>
          ) : data && (
            <div className="space-y-10 animate-in fade-in duration-500">
              
              {activeTab === 'overview' && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {data.saldos.map((s, i) => (
                      <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden h-32 flex flex-col justify-center">
                        <div className="absolute top-0 right-0 p-2 opacity-10">
                            <Wallet className="w-10 h-10 text-slate-400" />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 relative z-10 leading-tight pr-4">{s.banco}</p>
                        <p className="text-2xl font-black text-slate-900 relative z-10">R$ {s.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <CardHighlight 
                        icon={<ArrowUpCircle className="text-emerald-500" />} 
                        title="Receitas Recebidas" 
                        subtitle={`Total do Fluxo de Caixa (L7)`} 
                        value={data.fluxoReceitas[0].realizado} 
                        color="emerald" 
                    />
                    <CardHighlight 
                        icon={<ArrowDownCircle className="text-rose-500" />} 
                        title="Pagamentos Realizados" 
                        subtitle={`Total do Fluxo de Caixa (L45)`} 
                        value={Math.abs(data.fluxoDespesas[0].realizado)} 
                        color="rose" 
                    />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <CardHighlight 
                        icon={<TrendingUp className="text-blue-500" />} 
                        title="Geração de Caixa" 
                        subtitle={`O que sobrou no bolso (L110)`} 
                        value={data.resumo.geracaoCaixa.realizado} 
                        color={data.resumo.geracaoCaixa.realizado >= 0 ? "blue" : "rose"} 
                    />
                    <CardHighlight 
                        icon={<Wallet className="text-slate-600" />} 
                        title="Saldo Final Projetado" 
                        subtitle={`Fim do mês de análise (L112)`} 
                        value={data.resumo.saldoFinal.realizado} 
                        color="slate" 
                    />
                  </div>
                </>
              )}

              {activeTab === 'cashflow' && (
                <div className="space-y-8">
                  <Section title="Entradas de Dinheiro" icon={<Plus className="text-emerald-500" />} color="emerald">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">
                          <th className="px-10 py-4 text-slate-900 font-black">Categoria</th>
                          <th className="px-10 py-4 text-slate-900 font-black">Planejado</th>
                          <th className="px-10 py-4 text-slate-900 font-black">Realizado</th>
                          <th className="px-10 py-4 text-slate-900 font-black">%</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {data.fluxoReceitas.map((item, i) => (
                          <tr key={i} className={`${item.level === 0 ? 'bg-emerald-50/10 font-black' : ''} hover:bg-slate-50 transition-colors`}>
                            <td className={`px-10 py-4 ${item.level === 1 ? 'font-bold pl-14 text-slate-700' : item.level === 2 ? 'pl-20 text-slate-400 text-xs italic' : 'text-emerald-700 text-base'}`}>
                                {item.categoria} <span className="text-[9px] text-slate-300 font-normal ml-2 tracking-tighter uppercase font-bold">L{item.row}</span>
                            </td>
                            <td className="px-10 py-4 text-slate-400 text-xs font-bold">R$ {item.planejado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                            <td className={`px-10 py-4 font-black ${item.realizado >= 0 ? 'text-slate-800' : 'text-rose-600'}`}>R$ {item.realizado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                            <td className="px-10 py-4">
                              <span className={`px-2 py-1 rounded-lg text-[9px] font-black ${item.percent >= 100 ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                {item.percent}%
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </Section>

                  <Section title="Saídas de Dinheiro" icon={<Minus className="text-rose-500" />} color="rose">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">
                          <th className="px-10 py-4 text-slate-900 font-black">Categoria</th>
                          <th className="px-10 py-4 text-slate-900 font-black">Planejado</th>
                          <th className="px-10 py-4 text-slate-900 font-black">Realizado</th>
                          <th className="px-10 py-4 text-slate-900 font-black">Situação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {data.fluxoDespesas.map((item, i) => (
                          <tr key={i} className={`${item.level === 0 ? 'bg-rose-50/10 font-black' : ''} hover:bg-slate-50 transition-colors`}>
                            <td className={`px-10 py-4 ${item.level === 1 ? 'font-bold pl-14 text-slate-700' : item.level === 2 ? 'pl-20 text-slate-400 text-xs italic' : 'text-rose-700 text-base'}`}>
                                {item.categoria} <span className="text-[9px] text-slate-300 font-normal ml-2 tracking-tighter uppercase font-bold">L{item.row}</span>
                            </td>
                            <td className="px-10 py-4 text-slate-400 text-xs font-bold">R$ {item.planejado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                            <td className={`px-10 py-4 font-black ${item.realizado < 0 ? 'text-rose-600' : 'text-slate-800'}`}>
                                R$ {item.realizado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                            </td>
                            <td className="px-10 py-4">
                                <span className={`px-2 py-1 rounded-lg text-[9px] font-black ${item.percent > 100 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                  {item.percent}%
                                </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </Section>
                </div>
              )}

              {activeTab === 'transactions' && (
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-8 border-b flex justify-between items-center bg-slate-50/50">
                        <h3 className="font-black text-slate-800 uppercase tracking-tight flex items-center gap-3 italic">
                            <Receipt className="text-blue-500" />
                            Histórico de Movimentações ({MONTHS[selectedMonth].label})
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">
                                    <th className="px-6 py-4">Data</th>
                                    <th className="px-6 py-4">Fornecedor / Cliente</th>
                                    <th className="px-6 py-4">Categoria / Descrição</th>
                                    <th className="px-6 py-4">Banco</th>
                                    <th className="px-6 py-4 text-right">Valor Real</th>
                                    <th className="px-6 py-4 text-right">Saldo Final</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {data.transacoes.length > 0 ? data.transacoes.map((t, i) => (
                                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-bold">{t.data}</td>
                                        <td className="px-6 py-4 font-black text-slate-800">{t.nome}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-blue-600 font-black text-[10px] uppercase tracking-tighter">{t.categoria}</span>
                                                <span className="text-slate-400 text-[11px] truncate max-w-[150px]">{t.descricao || 'Sem descrição'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-bold text-slate-500 text-[11px] uppercase tracking-widest">{t.contaBancaria}</td>
                                        <td className={`px-6 py-4 text-right font-black ${t.valorReal > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                            R$ {Math.abs(t.valorReal).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-6 py-4 text-right font-mono text-slate-400 text-xs">
                                            R$ {t.saldoAtualizado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${t.situacao === 'Quitado' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                                                {t.situacao}
                                            </span>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="7" className="p-20 text-center text-slate-300 font-black uppercase tracking-widest font-bold opacity-30">Nenhum registro para exibir.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
              )}

              {activeTab === 'ai' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-4 bg-gradient-to-br from-blue-700 to-indigo-900 p-12 rounded-[3.5rem] text-white shadow-2xl">
                    <BrainCircuit className="w-16 h-16 mb-8 opacity-90" />
                    <h3 className="text-4xl font-black mb-4 tracking-tighter leading-tight italic">Relatório<br/>Simples</h3>
                    <p className="text-blue-100 text-sm mb-12 font-bold leading-relaxed italic">Baseado nos números reais de {MONTHS[selectedMonth].label}.</p>
                    <button onClick={generateAIAnalysis} disabled={isAnalyzing} className="w-full bg-white text-blue-800 font-black py-6 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all uppercase tracking-widest text-[11px] font-black">
                      {isAnalyzing ? <Loader2 className="animate-spin mx-auto" /> : 'Pedir Explicação'}
                    </button>
                  </div>
                  <div className="lg:col-span-8 bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-sm min-h-[550px]">
                    {aiAnalysis ? (
                      <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap text-lg">
                        <div className="bg-blue-50/50 p-10 rounded-[3rem] border border-blue-100 font-medium italic shadow-inner">
                            {aiAnalysis}
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-40">
                        <FileText className="w-20 h-20 mb-6" />
                        <p className="font-black uppercase tracking-widest text-xs text-center leading-loose tracking-tighter pr-10 pl-10">Clique no botão para ver os conselhos estratégicos.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-6 py-5 rounded-3xl transition-all font-black text-[13px] uppercase tracking-tight ${active ? 'bg-blue-600 text-white shadow-xl shadow-blue-100 translate-x-1' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-800'}`}>
    <span className={active ? 'text-white' : 'text-slate-300'}>{icon}</span>
    {label}
  </button>
);

const CardHighlight = ({ icon, title, value, color, subtitle }) => {
    const getColorClass = () => {
        if (color === 'emerald') return 'bg-emerald-50';
        if (color === 'rose') return 'bg-rose-50';
        if (color === 'blue') return 'bg-blue-50';
        if (color === 'slate') return 'bg-slate-50';
        return 'bg-slate-50';
    };
    return (
        <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200 shadow-sm relative overflow-hidden group shadow-md hover:shadow-lg transition-all">
            <div className={`absolute -right-6 -top-6 w-40 h-40 ${getColorClass()} rounded-full opacity-40 group-hover:scale-110 transition-transform duration-700`}></div>
            <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-slate-50 rounded-2xl shadow-inner border border-slate-100">{icon}</div>
                    <div>
                        <h4 className="font-black text-slate-800 tracking-tight text-xl uppercase leading-none italic">{title}</h4>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">{subtitle}</p>
                    </div>
                </div>
                <p className="text-6xl font-black text-slate-900 tracking-tighter font-mono">
                    R$ {value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
            </div>
        </div>
    );
};

const Section = ({ title, icon, color, children }) => (
  <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden shadow-sm">
    <div className={`p-8 border-b ${color === 'emerald' ? 'bg-emerald-50/20' : 'bg-rose-50/20'} flex items-center gap-3`}>
        {icon}
        <h3 className="font-black text-lg uppercase tracking-tight text-slate-700 italic">{title}</h3>
    </div>
    <div className="overflow-x-auto">
        {children}
    </div>
  </div>
);

export default App;
