import { useContext } from "react";

import { FilterContext } from "../Context/FilterContext";

import { TodoContext } from "../Context/TodoContext";
import type { Todo } from "../types";
import TodoItem from "../component/TodoItem";

/* This component displays the list of todo items
 *TodoList retrieves todos from TodoContext and renders each todo item or an empty message*/
export default function TodoList() {
   const { todos } = useContext(TodoContext);
   const { filter, setFilter } = useContext(FilterContext);

   // Apply visibility filter
   const filteredTodos = todos.filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
   });

   return (
      <div>
         {/* Filter Buttons */}
         <div>
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("active")}>Active</button>
            <button onClick={() => setFilter("completed")}>Completed</button>
         </div>
         {/* If there are no todos, show a message */}
         {/* {todos.length === 0 && <p>No todos yet. Add one above 👆☝️</p>} */}
         {filteredTodos.length === 0 ? (
            <p>No todos yet. Add one above 👆☝️</p>
         ) : (
            <ul>
               {/* Loop through the todos and display each one */}
               {filteredTodos.map((todo: Todo) => (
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
