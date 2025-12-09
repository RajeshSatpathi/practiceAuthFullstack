import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../index.css"

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">MyApp</div>

      <div className="nav-toggle" onClick={() => setOpen(!open)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      <ul className={open ? "nav-links active" : "nav-links"}>
        <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link to="/signup" onClick={() => setOpen(false)}>Signup</Link></li>
        <li><Link to="/login" onClick={() => setOpen(false)}>Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
