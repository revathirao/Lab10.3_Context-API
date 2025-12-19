export type Theme = "light" | "dark";

export interface ThemeContextType {
   theme: Theme;
   toggleTheme: () => void;
}

export interface Todo {
   id: number;
   text: string;
   completed: boolean;
}
