
export interface SectionData {
  basePrice: number;
  discountPercent: number;
  discountAmount: number;
}

export type SectionKey = 'lenses' | 'ar' | 'frame';

export interface QuoteState {
  lenses: SectionData;
  ar: SectionData;
  frame: SectionData;
}

export interface SavedQuote {
  id: string;
  name: string;
  date: string;
  data: QuoteState;
}

export interface SectionConfig {
  id: SectionKey;
  title: string;
  icon: string;
  colorClass: string;
  bgGradient: string;
  focusClass: string;
}
