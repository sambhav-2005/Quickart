import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);

  function signup() {
    if (!name || !email || !password) {
      alert("All fields are required!");
      return;
    }
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    alert("Signup successful! You can now login.");
    navigate("/login");
  }

  return (
    <div className="authWrap">
      <div className="authCard">
        <div className="authHeader">Quickart — Signup</div>
        <div className="authBody">
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            required
          />
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
          <label>Password</label>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              style={{ flex: 1 }}
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <button
              className="fButton"
              onClick={(e) => {
                e.preventDefault();
                setShowPwd((v) => !v);
              }}
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
          <div className="hint">Password should be 6+ characters.</div>
          <button className="authSubmit" onClick={signup}>
            Signup
          </button>
          <Link className="authAlt" to="/login">
            Already have an account? Login
          </Link>
        </div>
      </div>
    </div>
  );
}
