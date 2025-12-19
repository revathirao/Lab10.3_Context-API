import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import AppProvider from "./component/AppProvider.tsx";
import { ThemeProvider } from "./Context/ThemeContext.tsx";

createRoot(document.getElementById("root")!).render(
   <StrictMode>
      <ThemeProvider>
         <AppProvider>
            <App />
         </AppProvider>
      </ThemeProvider>
   </StrictMode>
);
