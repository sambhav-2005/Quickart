import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();

  function login() {
    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");
    const savedName = localStorage.getItem("name");
    if (email === savedEmail && password === savedPassword) {
      alert("Login successful! Welcome " + (savedName || ""));
      navigate("/");
    } else {
      alert("Invalid email or password!");
    }
  }

  return (
    <div className="authWrap">
      <div className="authCard">
        <div className="authHeader">Quickart — Login</div>
        <div className="authBody">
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
          <div className="hint">Use the credentials you signed up with.</div>
          <button className="authSubmit" onClick={login}>
            Login
          </button>
          <Link className="authAlt" to="/signup">
            Don't have an account? Signup
          </Link>
        </div>
      </div>
    </div>
  );
}
