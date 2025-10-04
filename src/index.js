import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";

// Import AOS CSS
import "aos/dist/aos.css";

// Import custom CSS files
import "./styles/templatemo-chain-app-dev.css";
import "./styles/animated.css";
import "./styles/owl.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
