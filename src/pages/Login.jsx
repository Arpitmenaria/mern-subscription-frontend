import { useState } from "react";
import api from "../api/axios";
import { saveAuth } from "../auth/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await api.post("/auth/login", { email, password });
    saveAuth(res.data.token, res.data.role);
    window.location.href = "/dashboard";
  };

  return (
  <div className="container">
    <h2>Login</h2>

    <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
    <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

    <button onClick={login}>Login</button>
  </div>
);
}
