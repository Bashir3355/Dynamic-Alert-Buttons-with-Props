// Import React
import React from "react";

// Import ReactDOM to display the app in the browser
import ReactDOM from "react-dom/client";

// Import the App component
import App from "./App";

// Import the CSS file
import "./index.css";

// Find the root element and render the React app
ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode helps find problems during development
  <React.StrictMode>
    {/* Display the App component */}
    <App />
  </React.StrictMode>
);