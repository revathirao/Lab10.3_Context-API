// import { AppProvider } from "./component/AppProvider";

// import { useContext } from "react";
// import { TodoContext } from "./Context/TodoContext";
import TodoInput from "./component/TodoInput";
import TodoList from "./component/TodoList";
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
   return (
      <div className="app">
         <h1>Todo App</h1>

         <TodoInput />
         <TodoList />
      </div>
   );
}

export default App;
