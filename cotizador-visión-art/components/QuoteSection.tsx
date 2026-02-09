
import React from 'react';
import { SectionData, SectionConfig } from '../types';

interface QuoteSectionProps {
  config: SectionConfig;
  data: SectionData;
  onChange: (newData: SectionData) => void;
}

const QuoteSection: React.FC<QuoteSectionProps> = ({ config, data, onChange }) => {
  const subtotal = Math.max(0, data.basePrice - data.discountAmount);

  const handleBasePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    const newAmount = (val * data.discountPercent) / 100;
    onChange({
      ...data,
      basePrice: val,
      discountAmount: parseFloat(newAmount.toFixed(2))
    });
  };

  const handlePercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    const clampedVal = Math.min(100, Math.max(0, val));
    const newAmount = (data.basePrice * clampedVal) / 100;
    onChange({
      ...data,
      discountPercent: clampedVal,
      discountAmount: parseFloat(newAmount.toFixed(2))
    });
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    const clampedVal = Math.min(data.basePrice, Math.max(0, val));
    const newPercent = data.basePrice > 0 ? (clampedVal / data.basePrice) * 100 : 0;
    onChange({
      ...data,
      discountAmount: clampedVal,
      discountPercent: parseFloat(newPercent.toFixed(2))
    });
  };

  const handleReset = () => {
    onChange({
      basePrice: 0,
      discountPercent: 0,
      discountAmount: 0
    });
  };

  return (
    <section className={`bg-white dark:bg-card-dark rounded-2xl shadow-sm overflow-hidden border ${config.id === 'lenses' ? 'border-blue-500/30' : 'border-slate-200 dark:border-white/5'} transition-all duration-300`}>
      <div className={`p-4 bg-gradient-to-r ${config.bgGradient} to-transparent flex justify-between items-center`}>
        <div className="flex items-center gap-2">
          <span className={`material-symbols-outlined ${config.colorClass} font-bold`}>{config.icon}</span>
          <h3 className="font-bold text-lg tracking-tight">{config.title}</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-[10px] font-black uppercase tracking-widest ${config.colorClass} bg-current/10 px-2 py-1 rounded-md`}>
            Subtotal: ${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
          <button 
            onClick={handleReset}
            className="flex size-7 items-center justify-center rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all active:scale-90"
            title="Reiniciar sección"
          >
            <span className="material-symbols-outlined text-[18px]">restart_alt</span>
          </button>
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        {/* Precio Base */}
        <label className="block">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wider">Precio Base</span>
          <div className="relative group">
            <input 
              className={`w-full bg-slate-50 dark:bg-background-dark border-transparent dark:border-white/5 rounded-xl h-14 pl-12 pr-4 focus:ring-2 ${config.focusClass} focus:bg-white dark:focus:bg-background-dark text-xl font-bold transition-all`} 
              placeholder="0.00" 
              type="number"
              step="0.01"
              value={data.basePrice || ''}
              onChange={handleBasePriceChange}
            />
            <span className={`material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:${config.colorClass} transition-colors`}>payments</span>
          </div>
        </label>

        {/* Descuentos */}
        <div className="grid grid-cols-2 gap-4">
          <label>
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wider">Descuento (%)</span>
            <div className="relative group">
              <input 
                className={`w-full bg-slate-50 dark:bg-background-dark border-transparent dark:border-white/5 rounded-xl h-12 pl-4 pr-10 focus:ring-2 ${config.focusClass} focus:bg-white dark:focus:bg-background-dark font-semibold transition-all`} 
                placeholder="0" 
                type="number"
                step="0.1"
                value={data.discountPercent || ''}
                onChange={handlePercentChange}
              />
              <span className={`absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-black group-focus-within:${config.colorClass} transition-colors`}>%</span>
            </div>
          </label>
          <label>
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wider">Descuento ($)</span>
            <div className="relative group">
              <input 
                className={`w-full bg-slate-50 dark:bg-background-dark border-transparent dark:border-white/5 rounded-xl h-12 pl-8 pr-4 focus:ring-2 ${config.focusClass} focus:bg-white dark:focus:bg-background-dark font-semibold transition-all`} 
                placeholder="0.00" 
                type="number"
                step="0.01"
                value={data.discountAmount || ''}
                onChange={handleAmountChange}
              />
              <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-black group-focus-within:${config.colorClass} transition-colors`}>$</span>
            </div>
          </label>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
