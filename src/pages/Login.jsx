import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import "../styles/components.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email) return alert("Enter email");
    dispatch(login({ email }));
    navigate("/dashboard");
  };

  return (
    <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ background: "white", padding: "30px", width: "350px", borderRadius: "8px", boxShadow: "0 3px 8px rgba(0,0,0,0.1)" }}>
        <h2 style={{ marginBottom: "20px" }}>WorkSphere Login</h2>

        <input
          className="input"
          placeholder="Corporate Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="button primary" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}
