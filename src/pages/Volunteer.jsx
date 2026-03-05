import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function Volunteer() {
  const [name, setName] = useState("");
  const [event, setEvent] = useState("");
  const [availability, setAvailability] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => {
    fetchVolunteers();
  }, []);

  async function fetchVolunteers() {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;
    if (!user) return;

    const { data, error } = await supabase
      .from("volunteers")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) setList(data || []);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;
    if (!user) return alert("Please login first");

    const { error } = await supabase.from("volunteers").insert([
      {
        user_id: user.id,
        name,
        event,
        availability,
        status: "Registered",
      },
    ]);

    if (error) return alert(error.message);

    setName("");
    setEvent("");
    setAvailability("");
    fetchVolunteers();
  }

  return (
    <div className="container mt-4">
      <h2>Volunteer Registration</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          className="form-control mb-2"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Event Name (e.g., Blood Drive)"
          value={event}
          onChange={(e) => setEvent(e.target.value)}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Availability (e.g., Sat 4pm - 7pm)"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          required
        />

        <button className="btn btn-success">Register</button>
      </form>

      <h4>Your Volunteer Requests</h4>

      {list.map((v) => (
        <div key={v.id} className="card p-3 mb-2">
          <div className="d-flex justify-content-between">
            <strong>{v.event}</strong>
            <span className="badge bg-primary">{v.status}</span>
          </div>
          <div className="mt-2">
            <div><b>Name:</b> {v.name}</div>
            <div><b>Availability:</b> {v.availability}</div>
          </div>
        </div>
      ))}
    </div>
  );
}