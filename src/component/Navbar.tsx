//Activity 1 Lesson 5
// import { useContext } from "react";
// import { ThemeContext } from "../Context/ThemeContext";
//Navbar
// export function Navbar() {
//    // Consume theme context
//    const { theme, toggleTheme } = useContext(ThemeContext);

//    return (
//       <nav
//          style={{
//             padding: "10px",
//             backgroundColor: theme === "light" ? "#eee" : "#333",
//             color: theme === "light" ? "#000" : "#fff",
//          }}>
//          <h3>My App</h3>
//          <button onClick={toggleTheme}>Toggle Theme</button>
//       </nav>
//    );
// }
// //APP
// import { useState } from "react";
// import { ThemeContext } from "./Context/ThemeContext";
// import { Navbar } from "./component/Navbar";
// import { Content } from "./component/Content";
// import "./App.css";

// function App() {
//    // Theme state
//    const [theme, setTheme] = useState<"light" | "dark">("light");

//    // Toggle function
//    const toggleTheme = () => {
//       setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
//    };

//    //  RETURN MUST BE INSIDE THIS FUNCTION
//    return (
//       <ThemeContext.Provider value={{ theme, toggleTheme }}>
//          <Navbar />
//          <Content />
//       </ThemeContext.Provider>
//    );
// }

// //  Export AFTER function ends
// export default App;

// Content

// import { useContext } from "react";
// import { ThemeContext } from "../Context/ThemeContext";

// export function Content() {
//   // Consume theme context
//   const { theme } = useContext(ThemeContext);

//   return (
//     <div
//       style={{
//         padding: "20px",
//         minHeight: "200px",
//         backgroundColor: theme === "light" ? "#fff" : "#111",
//         color: theme === "light" ? "#000" : "#fff",
//       }}
//     >
//       <h2>Content Area</h2>
//       <p>The current theme is <strong>{theme}</strong>.</p>
//     </div>
//   );
// }

//Theme context
// import React from "react";

// // Shape of the context data
// export interface ThemeContextType {
//    theme: "light" | "dark";
//    toggleTheme: () => void;
// }

// // Create the context
// export const ThemeContext = React.createContext<ThemeContextType>({
//    theme: "light",
//    toggleTheme: () => {},
// });

// export default ThemeContext;
//------------------------------Activity 1 complete-----------------------------------
//Activity 1 Lesson 6

//context/ThemeContext.tsx

// import { createContext } from "react";

// export interface ThemeContextType {
//   theme: "light" | "dark";
//   toggleTheme: () => void;
// }

// export const ThemeContext = createContext<ThemeContextType>({
//   theme: "light",
//   toggleTheme: () => {},
// });

// context/UserContext.tsx

// import { createContext } from "react";

// export interface UserContextType {
//   currentUser: string | null;
//   login: (name: string) => void;
//   logout: () => void;
// }

// export const UserContext = createContext<UserContextType>({
//   currentUser: null,
//   login: () => {},
//   logout: () => {},
// });

// providers/AppProviders.tsx

// import { useState, ReactNode, useCallback } from "react";
// import { ThemeContext } from "../context/ThemeContext";
// import { UserContext } from "../context/UserContext";

// export function AppProviders({ children }: { children: ReactNode }) {
//   // Theme state
//   const [theme, setTheme] = useState<"light" | "dark">("light");

//   // User state
//   const [currentUser, setCurrentUser] = useState<string | null>(null);

//   // Memoized functions (important for performance)
//   const toggleTheme = useCallback(() => {
//     setTheme(prev => (prev === "light" ? "dark" : "light"));
//   }, []);

//   const login = useCallback((name: string) => {
//     setCurrentUser(name);
//   }, []);

//   const logout = useCallback(() => {
//     setCurrentUser(null);
//   }, []);

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       <UserContext.Provider value={{ currentUser, login, logout }}>
//         {children}
//       </UserContext.Provider>
//     </ThemeContext.Provider>
//   );
// }

// components/Header.tsx
// import { useContext } from "react";
// import { UserContext } from "../context/UserContext";

// // React.memo prevents re-render if props/context values do not change
// export const Header = React.memo(function Header() {
//   console.log("Header rendered");

//   const { currentUser, login, logout } = useContext(UserContext);

//   return (
//     <header style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
//       {currentUser ? (
//         <>
//           <span>Welcome, {currentUser}</span>
//           <button onClick={logout} style={{ marginLeft: "10px" }}>
//             Logout
//           </button>
//         </>
//       ) : (
//         <button onClick={() => login("John")}>Login</button>
//       )}
//     </header>
//   );
// });

// components/Sidebar.tsx

// import { useContext } from "react";
// import { ThemeContext } from "../context/ThemeContext";

// export function Sidebar() {
//   console.log("Sidebar rendered");

//   const { theme, toggleTheme } = useContext(ThemeContext);

//   return (
//     <aside
//       style={{
//         padding: "10px",
//         width: "200px",
//         background: theme === "light" ? "#eee" : "#333",
//         color: theme === "light" ? "#000" : "#fff",
//       }}
//     >
//       <p>Sidebar</p>
//       <button onClick={toggleTheme}>Toggle Theme</button>
//     </aside>
//   );
// }


// components/MainContent.tsx

// import { useContext } from "react";
// import { ThemeContext } from "../context/ThemeContext";
// import { UserContext } from "../context/UserContext";

// export function MainContent() {
//   console.log("MainContent rendered");

//   const { theme } = useContext(ThemeContext);
//   const { currentUser } = useContext(UserContext);

//   return (
//     <main
//       style={{
//         padding: "20px",
//         background: theme === "light" ? "#fff" : "#111",
//         color: theme === "light" ? "#000" : "#fff",
//         flex: 1,
//       }}
//     >
//       <h2>Main Content</h2>
//       {currentUser ? (
//         <p>Showing content for {currentUser}</p>
//       ) : (
//         <p>Please log in to see content</p>
//       )}
//     </main>
//   );
// }

// App.tsx

// import { AppProviders } from "./providers/AppProviders";
// import { Header } from "./components/Header";
// import { Sidebar } from "./components/Sidebar";
// import { MainContent } from "./components/MainContent";

// function App() {
//   return (
//     <AppProviders>
//       <Header />
//       <div style={{ display: "flex" }}>
//         <Sidebar />
//         <MainContent />
//       </div>
//     </AppProviders>
//   );
// }

// export default App;
//---------------------------Activity 1 eends