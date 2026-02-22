import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

function Dashboard() {
  const { isLoggedIn } = useContext(AuthContext);

  console.log("Dashboard Re-rendered");

  return (
    <div className="dashboard">
      {isLoggedIn ? (
        <h3>Welcome User 🎉</h3>
      ) : (
        <h3>Please Login</h3>
      )}
    </div>
  );
}

export default Dashboard;