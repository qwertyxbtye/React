import React from "react";
import useOnlineStatus from "./Hooks/useOnlineStatus";

export const Navbar = () => {
  let onlineStatus = useOnlineStatus()

  return (
    <div>
      <div className="navbar">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "30px",
          }}
        >
          <div>
            <h1>LOGO</h1>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            <a href="/">Home</a> 
            <a href="/about"> About</a>{" "}
            <a href="/contact">Contact</a>{" "}
            <li>OnlineStatus: {onlineStatus ? '✅' : '🛑'}</li>
          </div>
          <div>
            <a href="/login">Login</a>{" "}
          </div>
        </div>
      </div>
    </div>
  );
};
