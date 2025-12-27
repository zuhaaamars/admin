import { useState } from "react";
import { Mail, Eye, EyeOff } from "lucide-react";
import "./css/loginadmin.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-container">
      <div className="login-card">
        {/* ===== LEFT ===== */}
        <div className="login-left">
          <h2 className="brand">BreatheUp</h2>
          <img
            src="https://cdn-icons-png.flaticon.com/512/4320/4320337.png"
            alt="illustration"
            className="login-image"
          />
        </div>

        {/* ===== RIGHT ===== */}
        <div className="login-right">
          <h2 className="welcome-text">Admin Panel</h2>
          <p className="login-subtitle">Login Admin</p>

          <div className="input-group">
            {/* Email */}
            <div className="input-wrapper">
              <input
                type="email"
                className="input-field"
                placeholder="Email Admin"
              />
              <Mail className="input-icon" size={18} />
            </div>

            {/* Password */}
            <div className="input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="input-field"
                placeholder="Password"
              />
              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>

            {/* Button */}
            <button className="login-button">Login</button>
          </div>
        </div>
      </div>
    </div>
  );
}
