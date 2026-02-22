import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function ThemeToggle() {
  const { toggleTheme } = useContext(ThemeContext);

  console.log("ThemeToggle Re-rendered");

  return (
    <button onClick={toggleTheme}>
      Toggle Theme
    </button>
  );
}

export default ThemeToggle;