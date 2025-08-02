import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import Grid from "./components/Grid/Grid.jsx";
// import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
