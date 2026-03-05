import { useState, useEffect } from "react";
import { supabase } from "../services/supabaseClient";

function LostFound() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("lost");
  const [imageUrl, setImageUrl] = useState("");
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;

    const { data, error } = await supabase
      .from("lost_found_items")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) setItems(data || []);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;

    if (!user) return alert("Please login first");

    await supabase.from("lost_found_items").insert([
      {
        user_id: user.id,
        title,
        description,
        type,
        image_url: imageUrl || null,
        status: "Pending",
      },
    ]);

    setTitle("");
    setDescription("");
    setImageUrl("");
    fetchItems();
  }

  async function markFound(id) {
    await supabase.from("lost_found_items").update({ status: "Found" }).eq("id", id);
    fetchItems();
  }

  return (
    <div className="container mt-4">
      <h2>Lost & Found</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <select
          className="form-select mb-2"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>

        <input
          className="form-control mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Image URL (optional)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button className="btn btn-success">Submit</button>
      </form>

      <h4>Your Posts</h4>

      {items.map((item) => (
        <div key={item.id} className="card mb-3 p-3">
          <div className="d-flex gap-3 align-items-start">
            <div className="flex-grow-1">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <strong className="d-block">{item.title}</strong>
                  <p className="mb-2 text-muted small">{item.description}</p>
                </div>

                <div className="d-flex gap-2">
                  <span className={`badge ${item.type === "lost" ? "badge-submitted" : "badge-resolved"}`}>
                    {item.type?.toUpperCase()}
                  </span>

                  <span className={`badge ${item.status === "Found" ? "badge-resolved" : "badge-progress"}`}>
                    {item.status}
                  </span>
                </div>
              </div>

              {item.status !== "Found" && (
                <div className="mt-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => markFound(item.id)}
                  >
                    Mark as Found
                  </button>
                </div>
              )}
            </div>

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
    </div>
  );
}

export default LostFound;