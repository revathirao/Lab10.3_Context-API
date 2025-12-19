import { createContext, useEffect, useState } from "react";
import type { Theme, ThemeContextType } from "../types/index";

// ThemeContext manages the global light/dark theme state for the application
export const ThemeContext = createContext<ThemeContextType>({
   theme: "light",
   toggleTheme: () => {},
});

/* ThemeProvider wraps the app and provides theme state and actions */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
   // Load theme from localStorage or default to light
   const [theme, setTheme] = useState<Theme>(() => {
      const savedTheme = localStorage.getItem("theme");
      return savedTheme === "dark" ? "dark" : "light";
   });

   // Save theme to localStorage whenever it changes
   useEffect(() => {
      localStorage.setItem("theme", theme);
   }, [theme]);

   // Toggle between light and dark themes
   function toggleTheme() {
      setTheme((prev) => (prev === "light" ? "dark" : "light"));
   }

   return (
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
         {children}
      </ThemeContext.Provider>
   );
}
