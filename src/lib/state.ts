import type { Roommate, FactorWeights, UtilityItem, SplitMethod } from './calculator';
import { PRESETS } from './presets';

export interface AppState {
  propertyName: string;
  currencySymbol: string;
  totalRent: number;
  method: SplitMethod;
  weights: FactorWeights;
  roommates: Roommate[];
  utilities: UtilityItem[];
}

export function detectCurrency(): string {
  if (typeof window === 'undefined') return '$';

  // 1. Try to detect by timezone
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) {
      const tzLower = tz.toLowerCase();
      if (tzLower.startsWith('america/')) {
        if (
          tzLower.includes('toronto') ||
          tzLower.includes('vancouver') ||
          tzLower.includes('winnipeg') ||
          tzLower.includes('halifax') ||
          tzLower.includes('edmonton')
        ) {
          return 'C$';
        }
        return '$';
      }
      if (tzLower.startsWith('europe/')) {
        if (tzLower.includes('london') || tzLower.includes('belfast')) {
          return '£';
        }
        return '€';
      }
      if (tzLower.startsWith('asia/')) {
        if (tzLower.includes('calcutta') || tzLower.includes('kolkata') || tzLower.includes('delhi') || tzLower.includes('bombay')) {
          return '₹';
        }
      }
      if (tzLower.startsWith('australia/')) {
        return 'A$';
      }
    }
  } catch (e) {
    // Ignore and fallback
  }

  // 2. Try to detect by language/locale
  try {
    const locale = navigator.language || (navigator.languages && navigator.languages[0]) || '';
    const country = locale.split('-')[1]?.toUpperCase();

    if (country) {
      switch (country) {
        case 'US':
          return '$';
        case 'GB':
          return '£';
        case 'IN':
          return '₹';
        case 'CA':
          return 'C$';
        case 'AU':
          return 'A$';
        case 'AT': case 'BE': case 'CY': case 'EE': case 'FI': case 'FR': case 'DE': case 'GR':
        case 'IE': case 'IT': case 'LV': case 'LT': case 'LU': case 'MT': case 'NL': case 'PT':
        case 'SK': case 'SI': case 'ES':
          return '€';
      }
    }

    const lang = locale.split('-')[0]?.toLowerCase();
    if (['fr', 'de', 'it', 'es', 'nl'].includes(lang)) {
      return '€';
    }
  } catch (e) {
    // Ignore
  }

  return '$'; // Fallback
}

export function getDefaultState(): AppState {
  const defaultPreset = PRESETS[0];
  let localCurrency = '$';
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('preferredCurrency');
      if (saved) {
        localCurrency = saved;
      } else {
        localCurrency = detectCurrency();
      }
    } catch (e) {
      console.warn('Failed to read preferredCurrency from localStorage:', e);
    }
  }
  return {
    propertyName: 'Oakwood Apartments — Unit 4B',
    currencySymbol: localCurrency,
    totalRent: defaultPreset.totalRent,
    method: 'equal', // Default visible immediately to Equal Split
    weights: { ...defaultPreset.weights },
    roommates: JSON.parse(JSON.stringify(defaultPreset.roommates)),
    utilities: JSON.parse(JSON.stringify(defaultPreset.utilities)),
  };
}

export function encodeStateToUrl(state: AppState): string {
  try {
    const compactState = {
      pn: state.propertyName,
      cs: state.currencySymbol,
      tr: state.totalRent,
      m: state.method,
      w: state.weights,
      r: state.roommates,
      u: state.utilities,
    };
    const jsonStr = JSON.stringify(compactState);
    const encoded = btoa(encodeURIComponent(jsonStr));
    const url = new URL(window.location.href);
    url.hash = `calc=${encoded}`;
    return url.toString();
  } catch (e) {
    console.error('Failed to encode state to URL:', e);
    return window.location.href;
  }
}

export function decodeStateFromUrl(): AppState | null {
  try {
    if (typeof window === 'undefined') return null;
    const hash = window.location.hash;
    if (!hash || !hash.includes('calc=')) return null;

    const base64Str = hash.split('calc=')[1];
    if (!base64Str) return null;

    const jsonStr = decodeURIComponent(atob(base64Str));
    const compactState = JSON.parse(jsonStr);

    return {
      propertyName: compactState.pn || 'Shared Rental',
      currencySymbol: compactState.cs || '$',
      totalRent: compactState.tr || 3000,
      method: compactState.m || 'equal',
      weights: compactState.w || getDefaultState().weights,
      roommates: compactState.r || getDefaultState().roommates,
      utilities: compactState.u || getDefaultState().utilities,
    };
  } catch (e) {
    console.warn('Failed to parse state from URL:', e);
    return null;
  }
}
