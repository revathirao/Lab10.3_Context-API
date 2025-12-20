import { useContext } from "react";
import TodoInput from "./component/TodoInput";
import { ThemeContext } from "./Context/ThemeContext";
import TodoList from "./component/TodoList";
import { FilterProvider } from "./Context/FilterContext";
import "./App.css";

function App() {
   /*Consume the context*/
   const { theme, toggleTheme } = useContext(ThemeContext);
   return (
      <div className={`app ${theme}`} id="app-container">
         <div className="header-container">
            <h1 className="header">Stellar Todo App</h1>

            {/* Theme toggle button */}
            <button id="theme-toggle" onClick={toggleTheme}>
               {theme === "light" ? "🌙 Switch to Dark" : "☀️ Switch to Light"}
            </button>
         </div>

         <TodoInput />
         <FilterProvider>
            <TodoList />
         </FilterProvider>
      </div>
   );
}

export default App;
