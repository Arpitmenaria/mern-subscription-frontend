import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Creator from "./pages/Creator";
import Subscriber from "./pages/Subscriber";
import Admin from "./pages/Admin";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/creator" element={<ProtectedRoute roles={["creator"]}><Creator /></ProtectedRoute>} />
        <Route path="/subscriber" element={<ProtectedRoute roles={["subscriber"]}><Subscriber /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><Admin /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
