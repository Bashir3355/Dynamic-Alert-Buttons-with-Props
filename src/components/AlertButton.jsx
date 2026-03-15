// Create a reusable button component that receives props
function AlertButton({ message, children }) {
  // Make a function that runs when the button is clicked
  const handleClick = () => {
    // Show the message in a browser alert
    alert(message);
  };

  // Return one button to the screen
  return (
    // Add the click event and style class to the button
    <button onClick={handleClick} className="alert-btn">
      {/* Show the text placed between the component tags */}
      {children}
    </button>
  );
}

// Export the component so other files can use it
export default AlertButton;