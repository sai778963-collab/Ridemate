import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import "./Register.css";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axios.post("http://localhost:8080/api/users/register", user);

      setMessage("Account created successfully. Redirecting to login...");
      setMessageType("success");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      setMessage("Registration failed. Please check your details and try again.");
      setMessageType("danger");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">
      <motion.section
        className="register-card"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="register-brand">
          <div className="register-logo-wrap">
            <img src={logo} alt="RideMate Logo" className="register-logo" />
          </div>
          <h1>Create your RideMate account</h1>
          <p>
            Join RideMate to post rides, find travel partners, and manage your journeys.
          </p>
        </div>

        {message && (
          <div className={`alert alert-${messageType} register-message`} role="alert">
            {message}
          </div>
        )}

        <form className="register-form" onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              className="form-control register-input"
              name="name"
              placeholder="Enter your full name"
              value={user.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              className="form-control register-input"
              name="email"
              type="email"
              placeholder="Enter your email address"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="phone">
              Phone Number
            </label>
            <input
              id="phone"
              className="form-control register-input"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={user.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              className="form-control register-input"
              name="password"
              type="password"
              placeholder="Create a password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-primary register-button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="register-login-link">
          Already have an account? <Link to="/">Login</Link>
        </div>
      </motion.section>
    </main>
  );
}

export default Register;
