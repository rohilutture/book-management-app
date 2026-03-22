import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar({ auth, onLogout }) {
  const navigate = useNavigate();

  function handleAddClick(e) {
    if (!auth.loggedIn) {
      e.preventDefault();
      navigate("/login");
      return;
    }
    navigate("/create");
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-badge" />
        Book Management
      </Link>

      <nav className="navlinks">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>

        <a
          href="/create"
          onClick={handleAddClick}
          className={auth.loggedIn ? "" : "disabled-link"}
          aria-disabled={!auth.loggedIn}
        >
          Add Book
        </a>

        {auth.loggedIn ? (
          <button
            className="btn danger"
            onClick={onLogout}
            style={{ fontSize: "14px", padding: "8px 14px" }}
          >
            Logout
          </button>
        ) : (
          <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
            Login
          </NavLink>
        )}
      </nav>
    </header>
  );
}