# Customer Support Zone - React Project

A modern, responsive Customer Support dashboard built with React and Vite. This application allows support agents to track incoming tickets, manage their current tasks, and resolve issues with real-time feedback using Toast notifications.

## 🚀 Features
- **Ticket Dashboard**: Grid layout showing all active customer support tickets.
- **Workflow Management**: Click tickets to move them into 'In-Progress'.
- **Task Resolution**: Mark tasks as resolved to update statistics.
- **Real-time Stats**: Banner dashboard reflecting current workload and performance.
- **Toast Notifications**: Built-in `react-toastify` for sleek alerts.
- **Premium Aesthetics**: Gradient cards, glassmorphic navbar, and smooth animations.

---

## 🛠️ Tech Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (Modern Design Token System)
- **Icons**: Lucide-React
- **Notifications**: React-Toastify

---

## 🧠 React Concepts Q&A

### 1. What is JSX, and why is it used?
**JSX (JavaScript XML)** is a syntax extension for JavaScript that allows you to write HTML-like code inside JavaScript files. 
- **Why it's used**: It makes the code more readable and descriptive of the UI structure. Instead of nesting complex `React.createElement` calls, JSX allows developers to visualize the UI component hierarchy directly in code.

### 2. What is the difference between State and Props?
- **Props (Properties)**: These are read-only inputs passed from a parent component to a child component. They are immutable from the child's perspective.
- **State**: This is data managed within a component that can change over time (e.g., user input, API data). When state changes, the component re-renders.

### 3. What is the useState hook, and how does it work?
`useState` is a hook that allows functional components to have local state.
- **How it works**: It returns an array with two elements: the current state value and a function to update it. 
  ```javascript
  const [count, setCount] = useState(0);
  ```
  When `setCount` is called, React schedules a re-render of the component with the new value.

### 4. How can you share state between components in React?
State can be shared in several ways:
1. **Lifting State Up**: Moving the state to the closest common ancestor of the components that need it (used in this project).
2. **Context API**: For global state that many components need.
3. **State Management Libraries**: Such as Redux, Zustand, or Recoil for larger applications.

### 5. How is event handling done in React?
In React, event handling is similar to DOM elements but with some differences:
- Events are named using **camelCase** (e.g., `onClick` instead of `onclick`).
- You pass a function as the event handler rather than a string.
- You can prevent default behavior using `e.preventDefault()`.
  ```javascript
  <button onClick={handleClick}>Submit</button>
  ```

---

## 💻 How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
