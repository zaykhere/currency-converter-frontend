import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm rounded-4 px-3 py-3 mb-4">
      <div className="container-fluid">

        <Link
          to="/"
          className="navbar-brand fw-bold fs-4"
        >
          💱 Currency Converter
        </Link>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          id="navbar"
          className="collapse navbar-collapse"
        >
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">

              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-semibold" : ""}`
                }
              >
                Home
              </NavLink>

            </li>

            <li className="nav-item">

              <NavLink
                to="/history"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-semibold" : ""}`
                }
              >
                History
              </NavLink>

            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}