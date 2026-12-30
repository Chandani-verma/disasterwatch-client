import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signup(name, email, password);
      navigate("/");
    } catch (err) {
      
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="center-page">
      <div className="auth-card">
        <h2>Create your account</h2>
        <p className="auth-sub">Get real-time flood and landslide alerts for your area</p>
        <form onSubmit={handleSubmit}>
          <label>Full name</label>
          <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />

          <label>Email</label>
          <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />

          <label>Password</label>
          <input type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required />

          <button type="submit" disabled={loading}>{loading ? "Creating account..." : "Create Account"}</button>
        </form>
        {error && <p className="msg-error">{error}</p>}
        <p className="link-row">Already have an account? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}