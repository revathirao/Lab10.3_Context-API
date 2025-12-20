import { useContext, useState } from "react";
import { TodoContext } from "../Context/TodoContext";
import type { Todo } from "../types";

// TodoItem displays a single todo and provides actions to toggle, edit, or delete it
export default function TodoItem({ todo }: { todo: Todo }) {
   /* Get functions from global TodoContext*/
   const { toggleTodo, deleteTodo, editTodo } = useContext(TodoContext);
   /* Local state to track edit mode*/
   const [isEditing, setisEditing] = useState(false);

   /* Local state to store edited text */
   const [editText, setEditText] = useState(todo.text);
   /* Save the edited todo text
    * function to save the changes made to a todo's text */

   function handleSave(): void {
      /* Check if the text is empty (after removing spaces with .trim())
       * If it is empty, stop the function and don't save anything */
      if (editText.trim() === "") return;
      if (editText === "") return;
      /* Call the global edit function to update the specific todo in the list */

      editTodo(todo.id, editText);
      /* Close the editing mode so the user sees the normal text again
      This ensures the user interface (UI) switches back from the "Input Box" 
      view to the "Normal Text" view automatically after saving */

      setisEditing(false); //State Cleanup
   }
   return (
      <li className="todo-item">
         {/* Checkbox to toggle completed state */}
         <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
         />
         {/* If editing, show input; otherwise show text */}

         {isEditing ? (
            <input
               type="text"
               value={editText}
               onChange={(e) => setEditText(e.target.value)}
            />
         ) : (
            <span
               style={{
                  textDecoration: todo.completed ? "line-through" : "none",
               }}>
               {todo.text}
            </span>
         )}

         {/* Edit / Save button */}
         {isEditing ? (
            <button onClick={handleSave}>Save</button>
         ) : (
            <button onClick={() => setisEditing(true)}>Edit</button>
         )}

         {/* Delete button */}
         <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </li>
   );
}
