import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark.toString());
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const theme = {
    isDark,
    toggleTheme,
    colors: isDark ? {
      primary: '#1890ff',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      cardBg: '#2a2a3e',
      textPrimary: '#ffffff',
      textSecondary: '#a0a0a0',
      border: '#404040',
      upBg: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
      downBg: 'linear-gradient(135deg, #7f1d1d 0%, #991b1b 100%)',
      upBorder: '#10b981',
      downBorder: '#ef4444'
    } : {
      primary: '#1890ff',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      cardBg: '#ffffff',
      textPrimary: '#1f2937',
      textSecondary: '#6b7280',
      border: '#e5e7eb',
      upBg: 'linear-gradient(135deg, #f0fdf4 0%, #d1fae5 100%)',
      downBg: 'linear-gradient(135deg, #fef2f2 0%, #fecaca 100%)',
      upBorder: '#d1fae5',
      downBorder: '#fecaca'
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};