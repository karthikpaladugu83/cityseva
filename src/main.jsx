import "./styles/appearance";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/theme.css";
import "./styles/mobile12.css";
import AppRouter from "./app/router";
import { LanguageProvider } from "./context/LanguageContext";

import "@fontsource-variable/manrope";
import "./styles/civic.css";
import "./features/public/engage.css";
import "./styles/fields.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <AppRouter />
    </LanguageProvider>
  </StrictMode>
);

