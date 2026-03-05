import { Link } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import logo from "../assets/saylani logo img.jpeg";

function Navbar() {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-expand-lg shadow-sm px-4"
         style={{ backgroundColor: "#66b032" }}>
      <div className="container-fluid">

        {/* Logo / Title */}
        <div className="d-flex align-items-center">
  <img
    src={logo}
    alt="Saylani Logo"
    style={{ height: "40px", marginRight: "10px" }}
  />
  <span className="text-white fw-bold fs-5">
    Saylani Mass IT Hub
  </span>
</div>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link text-white" to="/dashboard">
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/lostfound">
                Lost & Found
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/complaints">
                Complaints
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/volunteer">
                Volunteer
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/admin">
                Admin
              </Link>
            </li>
          </ul>

          <button
            className="btn btn-light btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;