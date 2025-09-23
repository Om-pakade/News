import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { News } from "./newsproject/news.jsx";
import "./newsproject/Demo.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <News />
  </StrictMode>
);
