import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav>
      <div className="container nav-inner">
        <div className="logo">
          <span className="logo-icon">⛬</span>
          <span className="logo-text">Shree Griha</span>
        </div>
        <ul className={`nav-links ${open ? "active" : ""}`}>
          <li><a href="#properties" onClick={() => setOpen(false)}>Properties</a></li>
          <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="#services" onClick={() => setOpen(false)}>Services</a></li>
          <li><a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Enquire Now</a></li>
        </ul>
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span><span></span><span></span>
        </div>
      </div>
    </nav>
  );
}
