import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Basit tip tanımları
export type Language = {
  code: string;
  name: string;
  flag: string;
};

export type Currency = {
  code: string;
  symbol: string;
  name: string;
};

// Sabit veriler
export const languages: Language[] = [
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' }
];

export const currencies: Currency[] = [
  { code: 'TRY', symbol: '₺', name: 'Türk Lirası' },
  { code: 'USD', symbol: '$', name: 'US Dollar' }
];

interface AppState {
  selectedLanguage: Language;
  selectedCurrency: Currency;
  
  setLanguage: (language: Language) => void;
  setCurrency: (currency: Currency) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedLanguage: languages[0], 
      selectedCurrency: currencies[0],
       
      setLanguage: (language: Language) => {
        set({ selectedLanguage: language });
      },
      
      setCurrency: (currency: Currency) => {
        set({ selectedCurrency: currency });
      },
    }),
    {
      name: 'app-settings', 
      partialize: (state) => ({
        selectedLanguage: state.selectedLanguage,
        selectedCurrency: state.selectedCurrency,
      }),
    }
  )
); 