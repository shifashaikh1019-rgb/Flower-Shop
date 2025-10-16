import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/auth/login", form);
    if (res.data.message === "Login Success") {
      navigate("/home");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" onChange={handleChange} /><br/><br/>
        <input name="password" type="text" placeholder="Password" onChange={handleChange} /><br/><br/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
