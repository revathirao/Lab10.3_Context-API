// import { AppProvider } from "./component/AppProvider";

import { useContext } from "react";
// import { TodoContext } from "./Context/TodoContext";
import TodoInput from "./component/TodoInput";
import { ThemeContext } from "./Context/ThemeContext";
import TodoList from "./component/TodoList";
import { FilterProvider } from "./Context/FilterContext";
import "./App.css";

function App() {
   //Consume the context
   const { theme, toggleTheme } = useContext(ThemeContext);
   return (
      <div className="app">
         <div className="header-container">
            <h1 className="header">Todo App</h1>
            <div className={`app ${theme}`}>
               {/* Theme toggle button */}
               <button onClick={toggleTheme}>
                  {theme === "light"
                     ? "🌙 Switch to Dark"
                     : "☀️ Switch to Light"}
               </button>
            </div>
         </div>

         <TodoInput />
         <FilterProvider>
            <TodoList />
         </FilterProvider>
      </div>
   );
}

export default App;
