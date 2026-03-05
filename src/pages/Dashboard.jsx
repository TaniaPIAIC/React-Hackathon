import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient.js";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data?.user?.email || "");
    });
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/");
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2 style={{ color: "#0057a8" }}>Saylani Portal</h2>

        {/* REMOVE this button if you already have Logout in Navbar */}
        <button onClick={handleLogout} className="btn btn-outline-danger">
          Logout
        </button>
      </div>

      <p className="text-muted">
        Welcome, <strong>{email}</strong>
      </p>

      <div className="row mt-4 g-3">
        <div className="col-md-4">
          <a
            className="btn w-100 text-white"
            style={{ background: "#66b032" }}
            href="/lostfound"
          >
            Lost & Found
          </a>
        </div>
        <div className="col-md-4">
          <a
            className="btn w-100 text-white"
            style={{ background: "#0057a8" }}
            href="/complaints"
          >
            Complaints
          </a>
        </div>
        <div className="col-md-4">
          <a
            className="btn w-100 text-white"
            style={{ background: "#66b032" }}
            href="/volunteer"
          >
            Volunteer
          </a>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;