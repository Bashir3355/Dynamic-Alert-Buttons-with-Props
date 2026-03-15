// Import the Toolbar component
import Toolbar from "./components/Toolbar";

// Create the main App component
function App() {
  // Return the app layout
  return (
    // Main container for the page
    <div className="app">
      {/* Main title */}
      <h1>Dynamic Alert Buttons with Props</h1>

      {/* Short instructions for the user */}
      <p>Click a button below to see its own alert message.</p>

      {/* Show the Toolbar component */}
      <Toolbar />
    </div>
  );
}

// Export App so it can be rendered
export default App;