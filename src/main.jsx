import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // your Tailwind import lives here
import "./palette.css";
import App from "./App.jsx";
import cLetter from "./assets/cletter.jpg";

const link =
  document.querySelector("link[rel~='icon']") || document.createElement("link");
link.rel = "icon";
link.type = "image/jpeg";
link.href = cLetter;
document.head.appendChild(link);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
