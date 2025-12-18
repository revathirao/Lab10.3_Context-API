type Theme = "light" | "dark";

interface ThemeContextType {
   theme: Theme;
   toggleTheme: () => void;
}

interface Todo {
   id: number;
   text: string;
   completed: boolean;
}
