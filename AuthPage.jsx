import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AuthPage.css";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  // Handle form submission and navigate to details page
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/details");
  };

  return (
    <div className="auth-container">
      <div className="content-wrapper">
        <h1 className="brand-title">PrepNXT</h1>
        <p className="subtitle">
          "Turn preparation into measurable readiness."
        </p>

        <div className="auth-card">
          <h2 className="auth-heading">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                className="auth-input"
              />
            )}

            <input
              type="email"
              placeholder="Email"
              className="auth-input"
            />

            <input
              type="password"
              placeholder="Password"
              className="auth-input"
            />

            <button type="submit" className="auth-button">
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          <p className="auth-toggle">
            {isLogin ? "New here?" : "Already have an account?"}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? " Register" : " Login"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}