import { getRole, logout } from "../auth/auth";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const role = getRole();

  return (
  <div className="container">
    <h2>Dashboard ({role})</h2>

    {role === "creator" && <a href="/creator">Creator Panel</a>}
    {role === "subscriber" && <a href="/subscriber">Subscriber Panel</a>}
    {role === "admin" && <a href="/admin">Admin Panel</a>}

    <button onClick={logout}>Logout</button>
  </div>
);
}
