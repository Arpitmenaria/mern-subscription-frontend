import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Subscriber() {
  const [creators, setCreators] = useState([]);
  const [content, setContent] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadCreators();
  }, []);

  const loadCreators = async () => {
    const res = await api.get("/users/creators");
    setCreators(res.data);
  };

  const subscribe = async (creatorId) => {
    await api.post(`/subscription/${creatorId}`, {
      plan: "monthly"
    });
    setMessage("Subscribed successfully");
  };

  const viewContent = async (creatorId) => {
    try {
      const res = await api.get(`/content/${creatorId}`);
      setContent(res.data);
      setMessage("");
    } catch (err) {
      setContent([]);
      setMessage(err.response.data.error);
    }
  };

  return (
    <div className="container">
      <h2>Subscriber Panel</h2>

      {message && <p style={{ color: "red" }}>{message}</p>}

      <h3>Available Creators</h3>
      {creators.map((c) => (
        <div key={c._id} className="card">
          <p>{c.name}</p>

          <button onClick={() => subscribe(c._id)}>Subscribe</button>
          <button onClick={() => viewContent(c._id)}>View Content</button>
        </div>
      ))}

      <h3>Content</h3>
      {content.map((c) => (
        <div key={c._id} className="card">
          <h4>{c.title}</h4>
          <p>{c.description}</p>
        </div>
      ))}
    </div>
  );
}
