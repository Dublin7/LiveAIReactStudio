// Theme system for LiveReact Studio
// Each theme defines all CSS variables for a complete UI transformation

import type { LucideIcon } from 'lucide-react';
import { Zap, Waves, Sunset, Terminal, Circle } from 'lucide-react';

export interface Theme {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  colors: {
    // Base colors
    background: string;
    foreground: string;
    border: string;
    
    // Card colors
    card: string;
    cardForeground: string;
    cardBorder: string;
    
    // Primary accent
    primary: string;
    primaryForeground: string;
    
    // Secondary accent
    secondary: string;
    secondaryForeground: string;
    
    // Muted/subtle
    muted: string;
    mutedForeground: string;
    
    // Accent highlights
    accent: string;
    accentForeground: string;
    
    // Destructive/danger
    destructive: string;
    destructiveForeground: string;
    
    // Input/form elements
    input: string;
    ring: string;
  };
}

export const themes: Theme[] = [
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon',
    description: 'Vibrant purple, magenta, and yellow on pure black',
    icon: Zap,
    colors: {
      background: '0 0% 0%',
      foreground: '0 0% 90%',
      border: '280 30% 20%',
      
      card: '240 5% 8%',
      cardForeground: '0 0% 90%',
      cardBorder: '280 30% 15%',
      
      primary: '280 90% 60%',
      primaryForeground: '0 0% 100%',
      
      secondary: '320 90% 65%',
      secondaryForeground: '0 0% 100%',
      
      muted: '240 5% 15%',
      mutedForeground: '0 0% 60%',
      
      accent: '320 85% 25%',
      accentForeground: '320 90% 90%',
      
      destructive: '0 85% 60%',
      destructiveForeground: '0 0% 100%',
      
      input: '280 20% 20%',
      ring: '280 90% 60%',
    },
  },
  {
    id: 'ocean-deep',
    name: 'Ocean Deep',
    description: 'Calming blues and cyans with aqua accents',
    icon: Waves,
    colors: {
      background: '210 50% 5%',
      foreground: '200 20% 88%',
      border: '200 30% 18%',
      
      card: '210 45% 8%',
      cardForeground: '200 20% 88%',
      cardBorder: '200 35% 15%',
      
      primary: '190 95% 50%',
      primaryForeground: '210 50% 10%',
      
      secondary: '200 85% 60%',
      secondaryForeground: '210 50% 10%',
      
      muted: '210 40% 12%',
      mutedForeground: '200 15% 60%',
      
      accent: '185 75% 20%',
      accentForeground: '190 95% 80%',
      
      destructive: '0 70% 55%',
      destructiveForeground: '0 0% 100%',
      
      input: '200 30% 18%',
      ring: '190 95% 50%',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset Glow',
    description: 'Warm oranges, corals, and pink gradients',
    icon: Sunset,
    colors: {
      background: '20 30% 8%',
      foreground: '30 15% 90%',
      border: '25 35% 20%',
      
      card: '20 25% 12%',
      cardForeground: '30 15% 90%',
      cardBorder: '25 30% 18%',
      
      primary: '15 85% 60%',
      primaryForeground: '0 0% 100%',
      
      secondary: '340 80% 65%',
      secondaryForeground: '0 0% 100%',
      
      muted: '20 20% 15%',
      mutedForeground: '30 10% 60%',
      
      accent: '30 70% 25%',
      accentForeground: '30 90% 90%',
      
      destructive: '0 75% 58%',
      destructiveForeground: '0 0% 100%',
      
      input: '25 25% 20%',
      ring: '15 85% 60%',
    },
  },
  {
    id: 'matrix-terminal',
    name: 'Matrix Terminal',
    description: 'Classic green phosphor on pure black',
    icon: Terminal,
    colors: {
      background: '0 0% 0%',
      foreground: '120 100% 85%',
      border: '120 50% 18%',
      
      card: '120 20% 5%',
      cardForeground: '120 100% 85%',
      cardBorder: '120 50% 12%',
      
      primary: '120 100% 50%',
      primaryForeground: '0 0% 0%',
      
      secondary: '140 90% 55%',
      secondaryForeground: '0 0% 0%',
      
      muted: '120 30% 10%',
      mutedForeground: '120 60% 50%',
      
      accent: '120 80% 15%',
      accentForeground: '120 100% 80%',
      
      destructive: '0 80% 55%',
      destructiveForeground: '0 0% 100%',
      
      input: '120 40% 12%',
      ring: '120 100% 50%',
    },
  },
  {
    id: 'monochrome-focus',
    name: 'Monochrome Focus',
    description: 'Pure grayscale for distraction-free coding',
    icon: Circle,
    colors: {
      background: '0 0% 8%',
      foreground: '0 0% 92%',
      border: '0 0% 22%',
      
      card: '0 0% 12%',
      cardForeground: '0 0% 92%',
      cardBorder: '0 0% 18%',
      
      primary: '0 0% 75%',
      primaryForeground: '0 0% 10%',
      
      secondary: '0 0% 35%',
      secondaryForeground: '0 0% 95%',
      
      muted: '0 0% 18%',
      mutedForeground: '0 0% 60%',
      
      accent: '0 0% 25%',
      accentForeground: '0 0% 90%',
      
      destructive: '0 0% 70%',
      destructiveForeground: '0 0% 10%',
      
      input: '0 0% 20%',
      ring: '0 0% 75%',
    },
  },
];

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  
  // Apply all color variables
  Object.entries(theme.colors).forEach(([key, value]) => {
    // Convert camelCase to kebab-case
    const cssVar = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    root.style.setProperty(`--${cssVar}`, value);
  });
  
  // Store theme preference in localStorage
  localStorage.setItem('livereact-theme', theme.id);
}

export function getStoredTheme(): Theme {
  const storedId = localStorage.getItem('livereact-theme');
  return themes.find(t => t.id === storedId) || themes[0];
}
