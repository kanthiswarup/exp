import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const { theme } = useContext(ThemeContext);

  console.log("App Re-rendered");

  return (
    <div className={`app ${theme}`}>
      <Navbar />
      <Dashboard />
    </div>
  );
}

export default App;