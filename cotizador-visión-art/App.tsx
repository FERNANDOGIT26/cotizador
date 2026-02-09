
import React, { useState, useMemo, useEffect } from 'react';
import { QuoteState, SectionKey, SectionData, SavedQuote } from './types';
import { SECTIONS, INITIAL_STATE } from './constants';
import QuoteSection from './components/QuoteSection';

const App: React.FC = () => {
  const [quote, setQuote] = useState<QuoteState>(() => {
    const saved = localStorage.getItem('optic-quote');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>(() => {
    const saved = localStorage.getItem('optic-saved-list');
    return saved ? JSON.parse(saved) : [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('optic-quote', JSON.stringify(quote));
  }, [quote]);

  useEffect(() => {
    localStorage.setItem('optic-saved-list', JSON.stringify(savedQuotes));
  }, [savedQuotes]);

  const updateSection = (key: SectionKey, newData: SectionData) => {
    setQuote(prev => ({
      ...prev,
      [key]: newData
    }));
  };

  const totals = useMemo(() => {
    let grandTotal = 0;
    let totalSavings = 0;
    let totalBasePrice = 0;

    (Object.values(quote) as SectionData[]).forEach(section => {
      const subtotal = Math.max(0, section.basePrice - section.discountAmount);
      grandTotal += subtotal;
      totalSavings += section.discountAmount;
      totalBasePrice += section.basePrice;
    });

    return {
      grandTotal,
      totalSavings,
      totalBasePrice
    };
  }, [quote]);

  const handleSaveCurrent = () => {
    const name = prompt('Nombre de la cotización:');
    if (!name) return;

    const newSave: SavedQuote = {
      id: Date.now().toString(),
      name,
      date: new Date().toLocaleString(),
      data: { ...quote }
    };

    setSavedQuotes(prev => [newSave, ...prev]);
  };

  const handleLoadQuote = (saved: SavedQuote) => {
    if (window.confirm(`¿Cargar cotización "${saved.name}"? Se perderán los cambios actuales.`)) {
      setQuote(saved.data);
      setIsModalOpen(false);
    }
  };

  const handleDeleteSaved = (id: string) => {
    if (window.confirm('¿Eliminar esta cotización guardada?')) {
      setSavedQuotes(prev => prev.filter(q => q.id !== id));
    }
  };

  const clearAll = () => {
    if (window.confirm('¿Estás seguro de que deseas borrar toda la cotización?')) {
      setQuote(INITIAL_STATE);
    }
  };

  const handleDownloadPDF = () => {
    alert('Generando cotización de Visión Art...\n\nTotal: $' + totals.grandTotal.toFixed(2));
    window.print();
  };

  return (
    <div className="flex flex-col min-h-screen max-w-lg mx-auto bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-background-dark/90 ios-blur border-b border-slate-200 dark:border-white/10 safe-top">
        <div className="flex items-center justify-between px-4 py-3">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-colors relative"
          >
            <span className="material-symbols-outlined text-slate-500">folder_open</span>
            {savedQuotes.length > 0 && (
              <span className="absolute top-2 right-2 size-2 bg-secondary rounded-full"></span>
            )}
          </button>
          
          <div className="flex-1 flex justify-center">
            <img 
              src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/vision-art-logo.png" 
              alt="Visión Art Logo" 
              className="h-14 w-auto logo-shadow brightness-110 dark:brightness-100 invert dark:invert-0"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if(parent) {
                  const span = document.createElement('span');
                  span.className = "text-lg font-black italic uppercase text-primary dark:text-secondary";
                  span.innerText = "VISIÓN ART";
                  parent.appendChild(span);
                }
              }}
            />
          </div>

          <button 
            onClick={clearAll}
            className="flex size-10 items-center justify-center rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            title="Limpiar todo"
          >
            <span className="material-symbols-outlined text-2xl">delete_sweep</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-6 pb-64">
        {SECTIONS.map(section => (
          <QuoteSection 
            key={section.id}
            config={section}
            data={quote[section.id]}
            onChange={(newData) => updateSection(section.id, newData)}
          />
        ))}

        <div className="pt-2 pb-4 px-1 space-y-3">
          <button 
            onClick={handleSaveCurrent}
            className="w-full py-4 rounded-2xl bg-secondary/10 border-2 border-dashed border-secondary/30 text-secondary font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-secondary/20 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-xl">save</span>
            Guardar Cotización Actual
          </button>
          
          <button 
            onClick={clearAll}
            className="w-full py-4 rounded-2xl border-2 border-dashed border-slate-200 dark:border-white/10 text-slate-400 dark:text-slate-500 font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:border-red-200 hover:text-red-400 dark:hover:border-red-500/20 dark:hover:text-red-400 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-xl">refresh</span>
            Reiniciar Formulario Completo
          </button>
        </div>
      </main>

      {/* Saved Quotes Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white dark:bg-card-dark rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
              <h2 className="text-xl font-black tracking-tight text-slate-800 dark:text-white uppercase">Guardados</h2>
              <button onClick={() => setIsModalOpen(false)} className="size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-white/5 text-slate-500">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {savedQuotes.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <span className="material-symbols-outlined text-5xl text-slate-200 dark:text-white/10">inventory_2</span>
                  <p className="text-slate-400 font-medium">No hay cotizaciones guardadas</p>
                </div>
              ) : (
                savedQuotes.map(sq => (
                  <div key={sq.id} className="p-4 bg-slate-50 dark:bg-background-dark/50 rounded-2xl border border-transparent hover:border-secondary/30 transition-all group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white leading-tight">{sq.name}</h4>
                        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{sq.date}</p>
                      </div>
                      <button 
                        onClick={() => handleDeleteSaved(sq.id)}
                        className="text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                    <button 
                      onClick={() => handleLoadQuote(sq)}
                      className="w-full py-2.5 rounded-xl bg-primary text-white text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all active:scale-95"
                    >
                      Cargar Cotización
                    </button>
                  </div>
                ))
              )}
            </div>
            
            <div className="p-6 bg-slate-50 dark:bg-background-dark/30 border-t border-slate-100 dark:border-white/5">
              <button 
                onClick={handleSaveCurrent}
                className="w-full h-14 bg-secondary text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined">add_circle</span>
                Guardar Nueva
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer / Summary Area */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white/95 dark:bg-background-dark/95 border-t border-slate-200 dark:border-white/10 px-4 pt-5 pb-10 ios-blur shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="space-y-4">
          <div className="flex items-end justify-between px-1">
            <div className="animate-in slide-in-from-bottom-2 duration-300">
              <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.25em] mb-1">Total a Pagar</p>
              <p className="text-5xl font-black text-secondary tracking-tighter leading-none">
                ${totals.grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-right pb-1 flex flex-col items-end gap-0.5">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
                Subtotal: ${totals.totalBasePrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
              <div className="flex items-center justify-end gap-1 text-emerald-500 dark:text-emerald-400 font-bold">
                <span className="material-symbols-outlined text-base">savings</span>
                <p className="text-sm tracking-tight">Descuento: -${totals.totalSavings.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
              <div className="flex items-center justify-end gap-1 text-[9px] text-slate-400 uppercase font-black tracking-widest mt-1">
                <span className="material-symbols-outlined text-[12px]">verified</span>
                <span>Visión Art Calidad</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={handleDownloadPDF}
              className="flex-[4] bg-primary text-white h-16 rounded-2xl font-bold text-lg flex items-center justify-between px-6 active:scale-[0.97] transition-all shadow-xl shadow-primary/40 border border-white/5 hover:brightness-110"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl">picture_as_pdf</span>
                <span>Exportar PDF</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
                <span className="material-symbols-outlined text-xs">description</span>
                <span className="text-[10px] uppercase font-black tracking-tighter">A4</span>
              </div>
            </button>
            <button className="flex-1 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl flex items-center justify-center active:scale-[0.95] transition-transform hover:bg-slate-200 dark:hover:bg-white/10 group">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 group-hover:scale-110 transition-transform">share</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
