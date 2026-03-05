import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn, signUp } from "../services/auth.js";
import logo from "../assets/saylani logo img.jpeg";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();   // 👈 INSIDE the function

  async function handleLogin() {
    try {
      await signIn(email, password);
      
      navigate("/dashboard");   // 🔥 redirect
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleSignup() {
    try {
      await signUp(email, password);
      alert("Signup successful ✅");
    } catch (err) {
      alert(err.message);
    }
  }


  return (
    
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <img
  src={logo}
  alt="Saylani Logo"
  style={{ height: "70px", marginBottom: "20px" }}
/>
      <h2>Login Page</h2>

      <input
        className="form-control mb-2"
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="form-control mb-2"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin} className="btn btn-primary w-100 mb-2">
        Login
      </button>

      <button onClick={handleSignup} className="btn btn-success w-100">
        Signup
      </button>
    </div>
  );
}

export default Login;