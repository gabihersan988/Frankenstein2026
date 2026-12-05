import { createContext, useContext } from 'react';

export const ThemeContext = createContext({
    theme: 'system',
    resolvedTheme: 'dark',
    setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);
