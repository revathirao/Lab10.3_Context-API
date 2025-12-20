import { useContext } from "react";

import { FilterContext } from "../Context/FilterContext";
import { TodoContext } from "../Context/TodoContext";
import type { Todo } from "../types";
import TodoItem from "../component/TodoItem";

/* This component displays the list of todo items
 *TodoList retrieves todos from TodoContext and renders each todo item or an empty message*/
export default function TodoList() {
   const { todos, clearCompleted } = useContext(TodoContext);
   const { filter, setFilter } = useContext(FilterContext);

   // Apply visibility filter
   const filteredTodos = todos.filter((todo: Todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
   });

   return (
      // <div>
      <div className="todo-container">
         {/* Filter Buttons */}
         <div>
            <button
               onClick={() => setFilter("all")}
               className={filter === "all" ? "active-filter-btn" : ""}>
               All
            </button>
            <button onClick={() => setFilter("active")}>Active</button>
            <button onClick={() => setFilter("completed")}>Completed</button>
         </div>

         {/* Clear All Button */}
         {(todos as Todo[]).some((todo) => todo.completed) && (
            <button
               id="clear-completed-btn"
               onClick={() => {
                  if (
                     window.confirm(
                        "Are you sure you want to clear completed todos?"
                     )
                  ) {
                     clearCompleted();
                  }
               }}>
               🗑 Clear Completed
            </button>
         )}

         {/* If there are no todos, show a message */}
         {/* {todos.length === 0 && <p>No todos yet. Add one above 👆☝️</p>} */}
         {filteredTodos.length === 0 ? (
            <p>No todos yet. Add one above 👆☝️</p>
         ) : (
            <ul>
               {/* Loop through the todos and display each one */}
               {filteredTodos.map((todo: Todo) => (
                  <TodoItem key={todo.id} todo={todo} />
               ))}
            </ul>
         )}
      </div>
   );
}
