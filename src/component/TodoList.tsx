// Import useContext to read data from TodoContext
import { useContext } from "react";

// Import the TodoContext to access todos
import { TodoContext } from "../Context/TodoContext";
import type { Todo } from "../types";
import TodoItem from "../component/TodoItem";

/* This component displays the list of todo items
 *TodoList retrieves todos from TodoContext and renders each todo item or an empty message*/
export default function TodoList() {
   const { todos } = useContext(TodoContext);

   return (
      <div>
         {/* If there are no todos, show a message */}
         {/* {todos.length === 0 && <p>No todos yet. Add one above 👆☝️</p>} */}
         {todos.length === 0 ? (
            <p>No todos yet. Add one above 👆☝️</p>
         ) : (
            <ul>
               {/* Loop through the todos and display each one */}
               {todos.map((todo: Todo) => (
                  //   <li key={todo.id}>
                  //      {/* Display the todo text */}
                  //      {todo.text}
                  //      {/* Show a checkmark if the todo is completed */}
                  //      {todo.completed ? "✔" : ""}
                  //   </li>
                  <TodoItem key={todo.id} todo={todo} />
               ))}
            </ul>
         )}
      </div>
   );
}
