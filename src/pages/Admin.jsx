import { logout } from "../auth/auth";

export default function Admin() {
  return (
    <div className="container">
      <h2>Admin Panel</h2>

      <p>
        Admin has unrestricted access to the system.
      </p>

      <ul>
        <li>Can view all users (backend allowed)</li>
        <li>Can view all content (backend allowed)</li>
        <li>Can view all subscriptions (backend allowed)</li>
      </ul>

      <p style={{ marginTop: "15px", fontSize: "14px", color: "#555" }}>
        (UI intentionally kept simple as per assignment instructions)
      </p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}
