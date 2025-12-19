// import { AppProvider } from "./component/AppProvider";

import { useContext } from "react";
// import { TodoContext } from "./Context/TodoContext";
import TodoInput from "./component/TodoInput";
import TodoList from "./component/TodoList";
import { ThemeContext } from "./Context/ThemeContext";

import "./App.css";

// function App() {
//    const { todos } = useContext(TodoContext);

//    return (
//       <div>
//          <h1>Todo App</h1>

//          {todos.length === 0 ? (
//             <p>No todos yet</p>
//          ) : (
//             <ul>
//                {todos.map((todo: any) => (
//                   <li key={todo.id}>
//                      {todo.text} {todo.completed ? "✔" : ""}
//                   </li>
//                ))}
//             </ul>
//          )}
//       </div>
//    );
// }

// export default App;

function App() {
   //Consume the context
   const { theme, toggleTheme } = useContext(ThemeContext);
   return (
      <div className="app">
         <h1 className="header">Todo App</h1>
         <div className={`app ${theme}`}>
            {/* Theme toggle button */}
            <button onClick={toggleTheme}>
               {theme === "light" ? "🌙 Switch to Dark" : "☀️ Switch to Light"}
            </button>

            <TodoInput />
            <TodoList />
         </div>
      </div>
   );
}

export default App;
