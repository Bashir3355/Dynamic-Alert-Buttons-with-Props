# Dynamic Alert Buttons with Props

This project is a simple React app built with Vite. It shows how to create a dynamic toolbar by rendering buttons from an array of objects. Each button gets its own message and text using props. When a button is clicked, it shows a browser alert with the message connected to that button.

## Project Goal

The goal of this assignment is to practice dynamic rendering in React by using the `.map()` function. This project also helps explain how props work, how the `children` prop works, and why the `key` prop is important when rendering lists.

## Features

- Built with React and Vite
- Uses a reusable `AlertButton` component
- Uses an array of objects for button data
- Uses `.map()` to render buttons dynamically
- Uses props to pass messages
- Uses `children` to display button text
- Uses a unique `key` prop for each button
- Shows a different alert for each button

## Button Examples

- Download File → `Downloading!`
- Share Document → `Sharing!`
- Print Page → `Printing!`
- Save Work → `Saving!`

## How to Run the Project

1. Open the terminal
2. Create the project:

```bash
npm create vite@latest dynamic-toolbar-assignment -- --template react

Go into the folder:

cd dynamic-toolbar-assignment

Install dependencies:

npm install

Start the development server:

npm run dev

Open the local Vite link in your browser

Project Structure
src/
  components/
    AlertButton.jsx
    Toolbar.jsx
  App.jsx
  main.jsx
  index.css
How It Works

The Toolbar component contains an array of button objects. Each object has an id, a message, and children text. The .map() function loops through the array and creates one AlertButton for each object. The message is passed as a prop, and the button text is shown by using the children prop. The key prop is added so React can track each item in the list correctly.

Test Cases
Normal Test Cases

Click Download File and check if the alert says Downloading!

Click Share Document and check if the alert says Sharing!

Click Print Page and check if the alert says Printing!

Edge Test Cases

Click the same button many times and make sure the same message still appears

Click all buttons in different order and make sure each button shows the correct alert

Refresh the page and test again to confirm all buttons still work correctly