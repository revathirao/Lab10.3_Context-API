import { createContext } from "react";

/* Create a Context object to act as a "global store" for our todo data.
 * We use 'export' so other components can import this to access the data.*/
export const TodoContext = createContext<any>(null);
