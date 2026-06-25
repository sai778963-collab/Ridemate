import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const navigate = useNavigate();

  useEffect(() => {
    const themeClass = theme === "dark" ? "dark-mode" : "light-mode";

    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(themeClass);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("name");
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">

        <img
          src={logo}
          alt="RideMate Logo"
          className="logo-img"
        />

        <div className="logo-text">
          <h2>RideMate</h2>
          <span>Travel Together</span>
        </div>

      </div>

      {/* Navigation Links */}
      <div className="links">

        <Link to="/dashboard">Dashboard</Link>

        <Link to="/rides">View Rides</Link>

        <Link to="/create-ride">Create Ride</Link>

        <Link to="/my-rides">My Rides</Link>

        <Link to="/my-bookings">My Bookings</Link>

        <Link to="/my-payments">My Payments</Link>

      </div>

      {/* Right Side */}
      <div className="right-section">

        <span className="welcome">
          Hi, <strong>{localStorage.getItem("name")}</strong>
        </span>

        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          type="button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <span className="theme-toggle-icon">{theme === "dark" ? "☀" : "☾"}</span>
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
