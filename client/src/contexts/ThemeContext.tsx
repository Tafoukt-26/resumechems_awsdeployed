import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Check if there's a saved theme in localStorage
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      return savedTheme;
    }
    
    // Check user's system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    
    return 'light';
  });

  useEffect(() => {
    // Save theme to localStorage
    localStorage.setItem('theme', theme);
    
    // Update document class for Tailwind dark mode
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Update CSS custom properties for styled-components
    const root = document.documentElement;
    if (theme === 'dark') {
      // Dark mode colors
      root.style.setProperty('--color-background', '#0f0f0f');
      root.style.setProperty('--color-card', '#1a1a1a');
      root.style.setProperty('--color-border', '#2a2a2a');
      root.style.setProperty('--color-text', '#e5e5e5');
      root.style.setProperty('--color-text-light', '#b3b3b3');
      root.style.setProperty('--color-heading', '#ffffff');
      root.style.setProperty('--color-link', '#9A7BC8');
      root.style.setProperty('--color-button', '#8A6CC9');
      root.style.setProperty('--color-button-hover', '#A990D5');
      root.style.setProperty('--color-accent', '#2A1E47');
      root.style.setProperty('--color-button-text', '#ffffff');
      root.style.setProperty('--color-primary', '#8A6CC9');
      root.style.setProperty('--color-primary-light', '#A990D5');
      root.style.setProperty('--color-primary-dark', '#5D4A8A');
      root.style.setProperty('--color-code-bg', '#1e1e1e');
      root.style.setProperty('--shadow-soft', '0 4px 6px rgba(0, 0, 0, 0.3)');
      root.style.setProperty('--shadow-medium', '0 8px 15px rgba(0, 0, 0, 0.4)');
      root.style.setProperty('--shadow-card', '0 2px 10px rgba(0, 0, 0, 0.2)');
    } else {
      // Light mode colors (restore original values)
      root.style.setProperty('--color-background', '#FFFFFF');
      root.style.setProperty('--color-card', '#F9F7FC');
      root.style.setProperty('--color-border', '#E9E4F0');
      root.style.setProperty('--color-text', '#333333');
      root.style.setProperty('--color-text-light', '#555555');
      root.style.setProperty('--color-heading', '#2A1E47');
      root.style.setProperty('--color-link', '#6D4BA5');
      root.style.setProperty('--color-button', '#8A6CC9');
      root.style.setProperty('--color-button-hover', '#5D4A8A');
      root.style.setProperty('--color-accent', '#F3EEFF');
      root.style.setProperty('--color-button-text', '#FFFFFF');
      root.style.setProperty('--color-primary', '#8A6CC9');
      root.style.setProperty('--color-primary-light', '#A990D5');
      root.style.setProperty('--color-primary-dark', '#5D4A8A');
      root.style.setProperty('--color-code-bg', '#F5F5F5');
      root.style.setProperty('--shadow-soft', '0 4px 6px rgba(93, 74, 138, 0.1)');
      root.style.setProperty('--shadow-medium', '0 8px 15px rgba(93, 74, 138, 0.15)');
      root.style.setProperty('--shadow-card', '0 2px 10px rgba(0, 0, 0, 0.03)');
    }
  }, [theme]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      // Only update if no theme is saved in localStorage
      if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};