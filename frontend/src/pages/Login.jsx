import { useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Login.css";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const redirectMessage = location.state?.message || "";

  const validateForm = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!user.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!emailPattern.test(user.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!user.password.trim()) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value
    });

    setErrors((current) => ({
      ...current,
      [name]: ""
    }));
    setServerError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);
      setServerError("");
      setSuccessMessage("");

      const response = await axios.post("http://localhost:8080/api/users/login", {
        email: user.email.trim(),
        password: user.password
      });
      const loggedInUser = response.data.user || response.data;
      const token = response.data.token || loggedInUser.token;
      const userId = response.data.userId || loggedInUser.userId || loggedInUser.id;
      const name = response.data.name || loggedInUser.name;

      if (token) {
        localStorage.setItem("token", token);
      }

      if (userId) {
        localStorage.setItem("userId", userId);
      }

      if (name) {
        localStorage.setItem("name", name);
      }

      setSuccessMessage("Login successful. Redirecting to dashboard...");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      setServerError("Invalid email or password.");
      setIsLoading(false);
      console.error(error);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-label="RideMate login">
        <div className="brand-section">
          <div className="logo-shell">
            <img src={logo} alt="RideMate Logo" className="login-logo" />
          </div>
          <h1>RideMate</h1>
          <p>Every journey is better when shared.</p>
        </div>

        <div className="welcome-copy">
          <h2>Welcome Back</h2>
          <p>Sign in to continue.</p>
        </div>

        {serverError && (
          <div className="message-banner error-message">{serverError}</div>
        )}

        {redirectMessage && !serverError && !successMessage && (
          <div className="message-banner info-message">{redirectMessage}</div>
        )}

        {successMessage && (
          <div className="message-banner success-message">{successMessage}</div>
        )}

        <form onSubmit={handleLogin} noValidate>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              className={`login-input ${errors.email ? "input-error" : ""}`}
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={user.email}
              onChange={handleChange}
              autoComplete="email"
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className={`password-wrap ${errors.password ? "input-error" : ""}`}>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={user.password}
                onChange={handleChange}
                autoComplete="current-password"
              />
              <button
                className="password-toggle"
                type="button"
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>

          <div className="form-meta">
            <Link to="/" className="forgot-link">
              Forgot Password?
            </Link>
          </div>

          <button className="login-button" type="submit" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="register-link">
          Don't have an account? <Link to="/register">Register</Link>
        </div>
      </section>
    </main>
  );
}

export default Login;
