/* Import useState to manage local input state*/
import { useState, useContext } from "react";

/* Import the TodoContext to access the addTodo function*/
import { TodoContext } from "../Context/TodoContext";

/* This component allows the user to add a new todo item */
export default function TodoInput() {
   /* Extract the addTodo function from TodoContext
    * Use the 'useContext' hook to connect to our TodoContext station.
    *"destructure" { addTodo } to pull out only the function we need to add new tasks.
    * This lets us add a new todo to the global todo list
    */
   const { addTodo } = useContext(TodoContext);

   /* Create local state to store what the user types in the input field*/
   const [text, setText] = useState("");

   /* This function runs when the form is submitted */
   function handleSubmit(e: React.FormEvent) {
      /* Prevent the page from refreshing when the form submits */
      e.preventDefault();
      /* If the input is empty or only spaces, do nothing*/
      if (text.trim() === "") return;
      /* Call the addTodo function from context to add a new todo */
      addTodo(text);
      /* Clear the input field after adding the todo */
      setText("");
   }

   /* The JSX below describes what appears on the screen */

   return (
      // Form element to handle submission when user presses Enter or clicks button
      <form onSubmit={handleSubmit}>
         {/* Input box where the user types the todo text */}
         <input
            type="text"
            placeholder="Add a new todo..."
            // The value shown in the input comes from local state
            value={text}
            // Update local state whenever the user types
            onChange={(e) => setText(e.target.value)}
         />

         {/* Button to submit the form and add the todo */}
         <button className="addBtn" type="submit">
            Add
         </button>
      </form>
   );
}
