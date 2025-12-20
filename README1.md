## Context API Todo Application

## Overview

This project is a Todo application built with React and TypeScript using the Context API for global state management. The application separates concerns by using three contexts: TodoContext, FilterContext, and ThemeContext.

The TodoContext, provided by the AppProvider, manages the core todo state and all related actions, including adding, toggling, editing, deleting, and clearing completed todos. All state updates are handled immutably using array methods such as map and filter. Todo data is persisted to localStorage, allowing the application state to be restored on page reload.

The FilterContext manages the visibility filter (all, active, completed) and allows components to update and consume the current filter state without prop drilling. The TodoList component consumes both TodoContext and FilterContext to display the correct subset of todos based on user selection.

The ThemeContext manages global light and dark theme state. The selected theme is persisted in localStorage and applied via conditional CSS class names, ensuring consistent styling across the application.

Components consume context values using the useContext hook and trigger state updates through context-exposed functions. This architecture enables clear data flow, improves maintainability, and ensures the UI always reflects the current application state.

## Work Flow

# #v Step 1: User types and submits

Component: TodoInput
const { addTodo } = useContext(TodoContext);
User types text → stored in local useState
User submits form → handleSubmit
addTodo(text);

# Step 2: Context function runs

Component: AppProvider
function addTodo(text: string) {
setTodos(prev => [
...prev,
{ id: Date.now(), text, completed: false }
]);
}

This updates the global todos state
React re-renders all consumers of TodoContext

# Step 3: TodoList receives updated state

Component: TodoList
const { todos } = useContext(TodoContext);
todos now includes the new item
Filter logic is applied:
const filteredTodos = todos.filter(...)

# Step 4: TodoItem renders

Component: TodoItem
<TodoItem key={todo.id} todo={todo} />
Each todo receives its data via props
UI updates automatically

## Toggle" Example: Toggle Todo

User clicks checkbox in TodoItem
Calls:
toggleTodo(todo.id)
AppProvider updates state using map
todos changes
TodoList + TodoItem re-render
Checkbox + text decoration update

## Filter Flow (Quick)

Filter buttons call:
setFilter("completed")
Stored in FilterContext
TodoList reads filter
UI updates instantly

## Theme Flow (Quick)

Button in App calls:
toggleTheme()
ThemeProvider updates state
.app.dark or .app.light class applied
CSS handles rest

## Screen shot

![alt text](image.png) darkmode
![ lightmode](image-1.png)
