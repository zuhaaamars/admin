import React from "react";
import { NavLink } from "react-router-dom";
import "./css/sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">
        <img src="/assets/breathup-hd.png" alt="BreathUp Logo" />
        <h2>
          Breath<span>Up</span>
        </h2>
      </div>

      <ul className="menu">
        {/* Pengguna Register */}
        <li>
          <NavLink
            to="/manajemen"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            Pengguna Register
          </NavLink>
        </li>

        {/* Tenaga Medis */}
        <li>
          <NavLink
            to="/manajementenagamedis"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            Tenaga Medis
          </NavLink>
        </li>

        {/* Faskes */}
        <li>
          <NavLink
            to="/manajemenscreening"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            Manajemen Screening
          </NavLink>
        </li>

        {/* Faskes */}
        <li>
          <NavLink
            to="/manajemenfaskes"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            Faskes
          </NavLink>
        </li>

        {/* Berita */}
        <li>
          <NavLink
            to="/manajemenberita"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            Berita
          </NavLink>
        </li>

      </ul>
    </aside>
  );
};

export default Sidebar;
