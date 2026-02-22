import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const { isLoggedIn, toggleLogin } = useContext(AuthContext);

  console.log("Navbar Re-rendered");

  return (
    <div className="navbar">
      <h2>Smart React App</h2>
      <button onClick={toggleLogin}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
      <ThemeToggle />
    </div>
  );
}

export default Navbar;