export type Theme = "light" | "dark";
export type Filter = "all" | "active" | "completed";

export interface ThemeContextType {
   theme: Theme;
   toggleTheme: () => void;
}

export interface Todo {
   id: number;
   text: string;
   completed: boolean;
}

export interface FilterContextType {
   filter: Filter;
   setFilter: (filter: Filter) => void;
}

export interface TodoContextType {
   todos: Todo[];
}
