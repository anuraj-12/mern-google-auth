import React from "react";
import { FaMountainSun } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import { useAuth } from "../Stores/auth-provider";
import "./Navbar.css";

const Header = () => {
  const { isLoggedin } = useAuth();
  

  return (
    <header>
      <div className="logo">
        <FaMountainSun />
      </div>

      <nav>
        <li>
          {" "}
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "text")}
            to="/"
          >
            Home{" "}
          </NavLink>{" "}
        </li>
        <li>
          {" "}
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "text")}
            to="/about"
          >
            About
          </NavLink>{" "}
        </li>
        <li>
          {" "}
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "text")}
            to="/service"
          >
            Services{" "}
          </NavLink>{" "}
        </li>
      </nav>
      {isLoggedin ? (
        <NavLink
          className={({ isActive }) => (isActive ? "active" : "text")}
          to="/logout"
        >
          Logout
        </NavLink>
      ) : (
        <NavLink
          className={({ isActive }) => (isActive ? "active" : "text")}
          to="/login"
        >
          Login
        </NavLink>
      )}
    </header>
  );
};

export default Header;
