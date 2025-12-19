import { useEffect, useState } from "react";
import { TodoContext } from "../Context/TodoContext";
import type { Todo } from "../types/index";
// import mockTodos from "./mockTodos";

/* This component wraps the app to provide global state management for Todos
 *AppProvider stores todo data, handles todo actions, and exposes them through TodoContext*/

export function AppProvider({ children }: { children: React.ReactNode }) {
   // Load from localStorage or fallback to mockTodos
   // Initialize state 'todos' with a lazy initializer function
   const [todos, setTodos] = useState<Todo[]>(() => {
      // Attempt to retrieve previously saved todos from the browser's localStorage
      const savedTodos = localStorage.getItem("todos");
      // If saved data exists, parse the JSON string; otherwise, use 'mockTodos' as the default
      // return savedTodos ? JSON.parse(savedTodos) : mockTodos;
      return savedTodos ? JSON.parse(savedTodos) : [];
   });

   // This effect runs every time the 'todos' state changes
   useEffect(() => {
      // Save the current state of 'todos' to localStorage as a JSON string for persistence
      localStorage.setItem("todos", JSON.stringify(todos));
   }, [todos]);

   // Function to create a new todo item
   /*It accepts a prev parameter, which represents the current (previous) state of the todo list
    *(presumably an array of objects).It then returns a new array, composed of all the existing
    *items (...prev)  followed by a new todo object*/
   function addTodo(text: string) {
      setTodos((prev) => [
         ...prev,
         {
            id: Date.now(),
            text,
            completed: false,
         },
      ]);
   }

   /* Defines the function 'toggleTodo' which accepts one argument: 'id' (a number representing the ID of the to-do item to be toggled).*/
   /*IThe function uses the map() method to create a new array. It iterates through the current
    *list: if it finds the item with the matching id, it creates a copy of that object with a flipped
    *completed value; otherwise, it returns the item unchanged ,re-render the UI. */
   function toggleTodo(id: number) {
      /* Calls the 'setTodos' state-setter function provided by a React useState hook.
       * It uses a functional update (the arrow function 'prev => ...') to ensure it works with the
       * most current 'prev' state of the todos array.*/
      setTodos((prev) =>
         /* Calls the array 'map' method on the previous state ('prev').
          *'map' creates a *new* array, ensuring the original state is not mutated directly.
          * It iterates over each 'todo' item in the array.*/
         prev.map(
            (todo) =>
               /* This is a ternary operator condition: checks if the current 'todo' item's ID matches the
                *'id' passed to the function.*/
               todo.id === id
                  ? /* If the condition is true (it's the matching todo item),
                 
                /* it creates a *new* object using the spread syntax (...todo) to copy all existing properties,
                 * then overrides the 'completed' property with its inverse value (!todo.completed, 
                 *e.g., true becomes false, false becomes true).*/

                    { ...todo, completed: !todo.completed }
                  : todo
            /* If the condition is false (it's not the matching todo item),
             * it returns the original 'todo' item unchanged.*/
         )
      );
   }

   /* Define a function to remove a todo item using its unique 'id'*/
   function deleteTodo(id: number) {
      /* Call the state updater function; 'prev' represents the current list of todos*/
      setTodos((prev) =>
         /* Create a brand new array by filtering out the item we want to remove
          * It keeps every 'todo' where the ID does NOT match the one we clicked and deletes the one that matches */
         prev.filter((todo) => todo.id !== id)
      );
   }

   /*It finds the matching ID in the list and replaces its text with a new value while keeping everything else the same.*/
   function editTodo(id: number, newText: string) {
      /* Use setTodos to update the list.
       * 'prev' represents the full todos array before the edit.
       * 'todo' represents a single item inside that array.
       */
      setTodos((prev) => {
         /* Use .map() to go through the list one by one and build a new version of it*/
         return prev.map((todo) => {
            /* Check: Is this the specific todo item the user wants to edit?*/
            if (todo.id === id) {
               /* If YES, return a NEW object with all the old data (...todo)
                * but replace the 'text' with the 'newText' from the user*/
               return { ...todo, text: newText };
            } else {
               /* If NO, return the todo exactly as it is (no changes needed)*/
               return todo;
            }
         });
      });
   }

   /* Define a function named clearCompleted that takes no arguments*/
   function clearCompleted() {
      /* Use the setTodos state updater to change the current list of todos*/
      setTodos((prev) =>
         /* Create a new array using .filter() to decide which items to keep
          * 'todo => !todo.completed' means: "Keep this item if completed is FALSE"*/
         prev.filter((todo) => !todo.completed)
      );
   }

   /* Bundle the state and all logic functions into one object
    * so they can be easily shared with other components via Context.*/
   const todosValue = {
      todos, // The current list of todo items
      addTodo,
      toggleTodo,
      deleteTodo,
      editTodo,
      clearCompleted,
   };

   return (
      <TodoContext.Provider value={todosValue}>{children}</TodoContext.Provider>
   );
}

export default AppProvider;
