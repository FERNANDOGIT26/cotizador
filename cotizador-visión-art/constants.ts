
import { SectionConfig } from './types';

export const SECTIONS: SectionConfig[] = [
  {
    id: 'lenses',
    title: 'Lentes',
    icon: 'visibility',
    colorClass: 'text-blue-500', // Azul más vibrante para resaltar
    bgGradient: 'from-blue-500/20', // Mayor opacidad
    focusClass: 'focus:ring-blue-500',
  },
  {
    id: 'ar',
    title: 'Antireflejante (AR)',
    icon: 'auto_fix_high',
    colorClass: 'text-purple-500',
    bgGradient: 'from-purple-500/10',
    focusClass: 'focus:ring-purple-500',
  },
  {
    id: 'frame',
    title: 'Armazón / Aro',
    icon: 'eyeglasses',
    colorClass: 'text-secondary', // Teal del logo
    bgGradient: 'from-secondary/10',
    focusClass: 'focus:ring-secondary',
  },
];

export const INITIAL_SECTION_DATA = {
  basePrice: 0,
  discountPercent: 0,
  discountAmount: 0,
};

export const INITIAL_STATE = {
  lenses: { ...INITIAL_SECTION_DATA },
  ar: { ...INITIAL_SECTION_DATA },
  frame: { ...INITIAL_SECTION_DATA },
};
