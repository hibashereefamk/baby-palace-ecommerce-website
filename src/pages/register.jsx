import  { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css"; 

function Register() {
  const [user, setUser] = useState({ 
    username: "", email: "", password: "" ,number:"",status:"active",
  cart:[],
  fav:[],
  orders:[]
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value.trim() });
  };

  const validate = () => {
    if (!user.username || !user.email || !user.password||!user.number) {
      setError("All fields are required");
      return false;
    } else if (!user.email.includes("@gmail.com")) {
      setError("Invalid email. Must contain @gmail.com");
      return false;
    } else if (user.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    setError("");
    return true;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    axios
      .post("http://localhost:3001/users", user)
      .then(() => {
       setUser({ username: "", email: "", password: "",number:"" });
        navigate("/login");
      })
      .catch(() => setError("Registration failed. Try again."));
  };

  return (
    <div className="body">
    <div className="container">
      <h2>Create Account</h2>
      <form onSubmit={submit}>
        <input
          type="text"
          name="username"
          value={user.username}
          placeholder="Enter your name"
          onChange={handleChange}
        />
        <input
          type="number"
          name="number"
          value={user.number}
          placeholder="Enter your number"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          value={user.email}
          placeholder="Enter your email"
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          value={user.password}
          placeholder="Enter password"
          onChange={handleChange}
        />
        {error && <p>{error}</p>}
        <button type="submit">Register</button>
      </form>
      <p style={{color:"black"}}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
    </div>
  );
}

export default Register;