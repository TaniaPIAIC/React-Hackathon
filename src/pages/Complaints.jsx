// import { useEffect, useState } from "react";
// import { supabase } from "../services/supabaseClient";

// export default function Complaints() {
//   const [category, setCategory] = useState("Internet");
//   const [description, setDescription] = useState("");
//   const [complaints, setComplaints] = useState([]);

//   useEffect(() => {
//     fetchComplaints();
//   }, []);

//   async function fetchComplaints() {
//     const { data: userData } = await supabase.auth.getUser();
//     const user = userData.user;

//     if (!user) return;

//     const { data, error } = await supabase
//       .from("complaints")
//       .select("*")
//       .eq("user_id", user.id)
//       .order("created_at", { ascending: false });

//     if (!error) setComplaints(data || []);
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();

//     const { data: userData } = await supabase.auth.getUser();
//     const user = userData.user;

//     if (!user) return alert("Please login first");

//     const { error } = await supabase.from("complaints").insert([
//       {
//         user_id: user.id,
//         category,
//         description,
//         status: "Submitted",
//       },
//     ]);

//     if (error) return alert(error.message);

//     setDescription("");
//     fetchComplaints();
//   }

//   return (
//     <div className="container mt-4">
//       <h2>Complaints</h2>

//       <form onSubmit={handleSubmit} className="mb-4">
//         <select
//           className="form-select mb-2"
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//         >
//           <option>Internet</option>
//           <option>Electricity</option>
//           <option>Water</option>
//           <option>Maintenance</option>
//           <option>Other</option>
//         </select>

//         <textarea
//           className="form-control mb-2"
//           placeholder="Write your complaint..."
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           required
//         />

//         <button className="btn btn-primary">Submit Complaint</button>
//       </form>

//       <h4>Your Complaints</h4>

//       {complaints.map((c) => (
//         <div key={c.id} className="card p-3 mb-2">
//           <div className="d-flex justify-content-between">
//             <strong>{c.category}</strong>
//             <span
//               className={`badge ${
//                 c.status === "Resolved"
//                   ? "bg-success"
//                   : c.status === "In Progress"
//                   ? "bg-warning text-dark"
//                   : "bg-secondary"
//               }`}
//             >
//               {c.status}
//             </span>
//           </div>
//           <p className="mb-0 mt-2">{c.description}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function Complaints() {
  const [category, setCategory] = useState("Internet");
  const [description, setDescription] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [userId, setUserId] = useState(null);

  // Simple notification (Bootstrap alert)
  const [notice, setNotice] = useState({ show: false, msg: "", type: "info" });

  // Track previous status values so we can detect changes
  const statusMapRef = useRef(new Map());

  useEffect(() => {
    let channel;

    const init = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;
      if (!user) return;

      setUserId(user.id);

      // initial load
      await fetchComplaints(user.id);

      // realtime subscription
      channel = supabase
        .channel("complaints-realtime")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "complaints" },
          (payload) => {
            const row = payload.new;
            if (!row) return;

            // Only react to THIS user's rows
            if (row.user_id !== user.id) return;

            if (payload.eventType === "INSERT") {
              setComplaints((prev) => [row, ...prev]);
              statusMapRef.current.set(row.id, row.status);
              return;
            }

            if (payload.eventType === "UPDATE") {
              const prevStatus = statusMapRef.current.get(row.id);
              const newStatus = row.status;

              // Update list instantly
              setComplaints((prev) =>
                prev.map((c) => (c.id === row.id ? row : c))
              );

              // Show notification only if status changed (admin updated)
              if (prevStatus && prevStatus !== newStatus) {
                setNotice({
                  show: true,
                  msg: `Your complaint status changed: ${prevStatus} → ${newStatus}`,
                  type: newStatus === "Resolved" ? "success" : "info",
                });

                // Auto-hide after 3 seconds
                setTimeout(() => {
                  setNotice((n) => ({ ...n, show: false }));
                }, 3000);
              }

              statusMapRef.current.set(row.id, newStatus);
            }
          }
        )
        .subscribe();
    };

    init();

    return () => {
      if (channel) supabase.removeChannel(channel);
    };
  }, []);

  async function fetchComplaints(uid) {
    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("user_id", uid)
      .order("created_at", { ascending: false });

    if (!error) {
      setComplaints(data || []);

      // build status map
      const m = new Map();
      (data || []).forEach((c) => m.set(c.id, c.status));
      statusMapRef.current = m;
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!userId) return alert("Please login first");

    const { error } = await supabase.from("complaints").insert([
      {
        user_id: userId,
        category,
        description,
        status: "Submitted",
      },
    ]);

    if (error) return alert(error.message);

    setDescription("");
    // No need to fetch again — realtime INSERT will add it.
  }

  // Optional: use your custom badge classes (if you have them in index.css)
  const badgeClass = (status) => {
    if (status === "Submitted") return "badge badge-submitted";
    if (status === "In Progress") return "badge badge-progress";
    return "badge badge-resolved";
  };

  return (
    <div className="container mt-4">
      <h2>Complaints</h2>

      {notice.show && (
        <div className={`alert alert-${notice.type}`} role="alert">
          {notice.msg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mb-4">
        <select
          className="form-select mb-2"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Internet</option>
          <option>Electricity</option>
          <option>Water</option>
          <option>Maintenance</option>
          <option>Other</option>
        </select>

        <textarea
          className="form-control mb-2"
          placeholder="Write your complaint..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button className="btn btn-primary">Submit Complaint</button>
      </form>

      <h4>Your Complaints</h4>

      {complaints.map((c) => (
        <div key={c.id} className="card p-3 mb-2">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <strong>{c.category}</strong>
              <p className="mb-0 mt-2">{c.description}</p>
            </div>

            <span className={badgeClass(c.status)}>{c.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}