// Import the AlertButton component
import AlertButton from "./AlertButton";

// Create the Toolbar component
function Toolbar() {
  // Store button data inside an array of objects
  const buttons = [
    { id: 1, message: "Downloading!", children: "Download File" },
    { id: 2, message: "Sharing!", children: "Share Document" },
    { id: 3, message: "Printing!", children: "Print Page" },
    { id: 4, message: "Saving!", children: "Save Work" },
  ];

  // Return the toolbar on the page
  return (
    // Wrapper div for all buttons
    <div className="toolbar">
      {/* Use map to create one AlertButton for each object */}
      {buttons.map((button) => (
        // Render AlertButton with a unique key and dynamic props
        <AlertButton
          key={button.id}
          message={button.message}
        >
          {button.children}
        </AlertButton>
      ))}
    </div>
  );
}

// Export Toolbar for use in App.jsx
export default Toolbar;