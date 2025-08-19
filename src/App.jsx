import React from "react";
import Routes from "./Routes";
import { ThemeProvider } from "./hooks/useTheme";
import { StoreProvider } from "./contexts/StoreContext";

function App() {
  return (
    <ThemeProvider>
      <StoreProvider>
        <Routes />
      </StoreProvider>
    </ThemeProvider>
  );
}

export default App;