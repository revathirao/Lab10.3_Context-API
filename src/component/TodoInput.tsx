// Import useState to manage local input state
import { useState, useContext } from "react";

// Import the TodoContext to access the addTodo function
import { TodoContext } from "../Context/TodoContext";

// This component allows the user to add a new todo item
export function TodoInput() {
   const { addTodo } = useContext(TodoContext);
   //    const { todo, setTodos } = useContext("");

   /* Extract the addTodo function from TodoContext
    * This lets us add a new todo to the global todo list*/
}
