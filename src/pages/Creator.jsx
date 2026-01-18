import { useState } from "react";
import api from "../api/axios";

export default function Creator() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const create = async () => {
    await api.post("/content", { title, description });
    alert("Content created");
  };

  return (
  <div className="container">
    <h2>Creator Panel</h2>

    <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
    <input placeholder="Description" onChange={(e) => setDescription(e.target.value)} />

    <button onClick={create}>Create Content</button>
  </div>
);
}
