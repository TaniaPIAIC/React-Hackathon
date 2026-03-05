// import { useEffect, useState } from "react";
// import { supabase } from "../services/supabaseClient";

// function Admin() {
//   const [complaints, setComplaints] = useState([]);
//   const [items, setItems] = useState([]);
//   const [volunteers, setVolunteers] = useState([]);

//   const [isAdmin, setIsAdmin] = useState(false);
//   const [checkingAdmin, setCheckingAdmin] = useState(true);

//   useEffect(() => {
//     checkAdmin();
//   }, []);

//   useEffect(() => {
//     if (isAdmin) fetchData();
//   }, [isAdmin]);

//   async function checkAdmin() {
//     setCheckingAdmin(true);

//     const { data, error } = await supabase.auth.getUser();
//     const email = data?.user?.email;

//     const adminEmails = ["taniatariq92@hotmail.com"];
//     setIsAdmin(!error && adminEmails.includes(email));

//     setCheckingAdmin(false);
//   }

//   async function fetchData() {
//     const { data: complaintsData } = await supabase
//       .from("complaints")
//       .select("*")
//       .order("created_at", { ascending: false });

//     const { data: itemsData } = await supabase
//       .from("lost_found_items")
//       .select("*")
//       .order("created_at", { ascending: false });

//     const { data: volunteersData } = await supabase
//       .from("volunteers")
//       .select("*")
//       .order("created_at", { ascending: false });

//     setComplaints(complaintsData || []);
//     setItems(itemsData || []);
//     setVolunteers(volunteersData || []);
//   }

//   async function updateComplaintStatus(id, newStatus) {
//     await supabase.from("complaints").update({ status: newStatus }).eq("id", id);
//     fetchData();
//   }

//   // Helpers for badge classes
//   const complaintBadgeClass = (status) => {
//     if (status === "Submitted") return "badge-submitted";
//     if (status === "In Progress") return "badge-progress";
//     return "badge-resolved";
//   };

//   const itemBadgeClass = (status) => {
//     // for Lost&Found: Pending / Found
//     if (status === "Found") return "badge-resolved";
//     return "badge-progress"; // Pending / anything else
//   };

//   const volunteerBadgeClass = (status) => {
//     // you can keep same like complaints OR just mark "Registered"
//     if (status === "Registered") return "badge-progress";
//     if (status === "Approved") return "badge-resolved";
//     return "badge-submitted";
//   };

//   if (checkingAdmin) return <h3>Checking admin...</h3>;
//   if (!isAdmin) return <h3>Access Denied</h3>;

//   return (
//     <div className="container mt-4">
//       <h2>Admin Dashboard</h2>

//       <hr />
//       <h4>All Complaints</h4>
//       {complaints.map((c) => (
//         <div key={c.id} className="card p-2 mb-2">
//           <strong>{c.category}</strong>
//           <p>{c.description}</p>

//           <div className="d-flex justify-content-between align-items-start">
//   <div>
//     <strong>{c.category}</strong>
//     <p className="mb-1">{c.description}</p>
//   </div>

//   <span className={`badge ${complaintBadgeClass(c.status)}`}>
//     {c.status}
//   </span>
// </div>

//           <select
//             className="form-select mt-2"
//             value={c.status}
//             onChange={(e) => updateComplaintStatus(c.id, e.target.value)}
//           >
//             <option value="Submitted">Submitted</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Resolved">Resolved</option>
//           </select>
//         </div>
//       ))}

//       <hr />
//       <h4>All Lost & Found Items</h4>
//       {items.map((item) => (
//         <div key={item.id} className="card p-2 mb-2">
//           <strong>{item.title}</strong>
//           <p>{item.description}</p>

//           <div className="d-flex justify-content-between align-items-start">
//   <div>
//     <strong>{item.category}</strong>
//     <p className="mb-1">{item.description}</p>
//   </div>

//   <span className={`badge ${itemBadgeClass(item.status)}`}>
//     {c.status}
//   </span>
// </div>

//           <span className={`badge ${itemBadgeClass(item.status)}`}>
//             {item.status}
//           </span>
//         </div>
//       ))}

//       <hr />
//       <h4>All Volunteers</h4>
//       {volunteers.map((v) => (
//         <div key={v.id} className="card p-2 mb-2">
//           <strong>{v.event}</strong>
//           <p>Name: {v.name}</p>
//           <p>Availability: {v.availability}</p>

//           <span className={`badge ${volunteerBadgeClass(v.status)}`}>
//             {v.status}
//           </span>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Admin;


import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

function Admin() {
  const [complaints, setComplaints] = useState([]);
  const [items, setItems] = useState([]);
  const [volunteers, setVolunteers] = useState([]);

  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(true);

  useEffect(() => {
    checkAdmin();
  }, []);

  useEffect(() => {
    if (isAdmin) fetchData();
  }, [isAdmin]);

  async function checkAdmin() {
    setCheckingAdmin(true);

    const { data, error } = await supabase.auth.getUser();
    const email = data?.user?.email;

    const adminEmails = ["taniatariq92@hotmail.com"];
    setIsAdmin(!error && adminEmails.includes(email));

    setCheckingAdmin(false);
  }

  async function fetchData() {
    const { data: complaintsData } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    const { data: itemsData } = await supabase
      .from("lost_found_items")
      .select("*")
      .order("created_at", { ascending: false });

    const { data: volunteersData } = await supabase
      .from("volunteers")
      .select("*")
      .order("created_at", { ascending: false });

    setComplaints(complaintsData || []);
    setItems(itemsData || []);
    setVolunteers(volunteersData || []);
  }

  async function updateComplaintStatus(id, newStatus) {
    await supabase.from("complaints").update({ status: newStatus }).eq("id", id);
    fetchData();
  }

  // badge helpers
  const complaintBadgeClass = (status) => {
    if (status === "Submitted") return "badge-submitted";
    if (status === "In Progress") return "badge-progress";
    return "badge-resolved";
  };

  const itemBadgeClass = (status) => {
    if (status === "Found") return "badge-resolved";
    return "badge-progress"; // Pending / Lost / etc
  };

  const volunteerBadgeClass = (status) => {
    if (status === "Registered") return "badge-progress";
    if (status === "Approved") return "badge-resolved";
    return "badge-submitted";
  };

  if (checkingAdmin) return <h3 className="container mt-4">Checking admin...</h3>;
  if (!isAdmin) return <h3 className="container mt-4">Access Denied</h3>;

  return (
    
  <div className="container mt-4">
    <h2>Admin Dashboard</h2>

    {/* 🔥 Dashboard Stats */}
    <div className="d-flex gap-3 mb-3">
      <span className="badge badge-progress">
        Complaints: {complaints.length}
      </span>
      <span className="badge badge-submitted">
        Lost & Found: {items.length}
      </span>
      <span className="badge badge-resolved">
        Volunteers: {volunteers.length}
      </span>
    </div>

    <hr />
    <h4>All Complaints</h4>

      {complaints.map((c) => (
        <div key={c.id} className="card mb-3">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <strong>{c.category}</strong>
              <p className="mb-1">{c.description}</p>
            </div>

            <span className={`badge ${complaintBadgeClass(c.status)}`}>
              {c.status}
            </span>
          </div>

          <select
            className="form-select mt-2"
            value={c.status}
            onChange={(e) => updateComplaintStatus(c.id, e.target.value)}
          >
            <option value="Submitted">Submitted</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      ))}

      <hr />
<h4>All Lost & Found Items</h4>

{items.map((item) => (
  <div key={item.id} className="card mb-3 p-3">
    <div className="d-flex justify-content-between align-items-start gap-3">
      {/* Left */}
      <div className="flex-grow-1">
        <strong className="d-block">{item.title}</strong>
        <p className="mb-2 text-muted small">{item.description}</p>

        <div className="d-flex gap-2">
          <span className={`badge ${item.type === "lost" ? "badge-submitted" : "badge-resolved"}`}>
            {item.type?.toUpperCase()}
          </span>

          <span className={`badge ${itemBadgeClass(item.status)}`}>
            {item.status}
          </span>
        </div>
      </div>

      {/* Right (image thumbnail) */}
      {item.image_url && (
        <img
          src={item.image_url}
          alt={item.title}
          className="lost-img"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}
    </div>
  </div>
))}

      <hr />
      <h4>All Volunteers</h4>

      {volunteers.map((v) => (
        <div key={v.id} className="card mb-3">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <strong>{v.event}</strong>
              <p className="mb-1">Name: {v.name}</p>
              <p className="mb-1">Availability: {v.availability}</p>
            </div>

            <span className={`badge ${volunteerBadgeClass(v.status)}`}>
              {v.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Admin;