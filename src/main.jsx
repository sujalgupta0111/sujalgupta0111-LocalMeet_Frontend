import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import QueryProvider from "./providers/query-provider";
import ReduxProvider from "./providers/redux-provider";
import ToasterProvider from "./providers/toaster-provider";

import { ThemeProvider } from "@/providers/theme-provider";

import App from "./App.jsx";
import "@/index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ReduxProvider>

      <QueryProvider>
        <ThemeProvider>
          <ToasterProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ToasterProvider>
        </ThemeProvider>
      </QueryProvider>
    </ReduxProvider>
  </StrictMode>
);