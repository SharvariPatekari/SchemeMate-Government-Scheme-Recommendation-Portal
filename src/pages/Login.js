
import React, { useState } from "react";
import "../styles/style.css";
import govLogo from "../assets/images/logo.jpg";
import loginImg from "../assets/images/login-illustration.jpg";
import { useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaMobileAlt,
  FaEye,
  FaEyeSlash,
  FaExclamationTriangle,
  FaLock,
  FaSignInAlt,
} from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("email");
  const [input, setInput] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const switchMode = (type) => {
    setMode(type);
    setInput("");
    setPassword("");
    setError("");
    setSuccess(false);
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async (credentialResponse) => {
    setError("");
    setSuccess(false);

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/google-login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            credential: credentialResponse.credential,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        setSuccess(true);
        setError("");

        setTimeout(() => {
          navigate("/");
        }, 1200);
      } else {
        setError(data.message || "Google Login failed.");
      }
    } catch (error) {
      console.error("GOOGLE LOGIN ERROR:", error);
      setError(
        "Unable to connect to server. Please make sure Flask is running."
      );
    }
  };

  // NORMAL LOGIN
  const handleLogin = async () => {
    if (!input.trim() || !password.trim()) {
      setError("Please fill all required fields.");
      return;
    }

    if (mode === "email") {
      const emailRegex = /\S+@\S+\.\S+/;

      if (!emailRegex.test(input)) {
        setError("Enter a valid email address.");
        return;
      }
    }

    if (mode === "mobile") {
      const mobileRegex = /^[6-9]\d{9}$/;

      if (!mobileRegex.test(input)) {
        setError("Enter a valid 10-digit mobile number.");
        return;
      }
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");
    setSuccess(false);

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: mode,
            input: input,
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        console.log("Login successful:", data);

        localStorage.setItem("user", JSON.stringify(data.user));

        setSuccess(true);
        setError("");

        setTimeout(() => {
          navigate("/");
        }, 1200);
      } else {
        setSuccess(false);
        setError(data.message || "Login failed.");
      }
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      setSuccess(false);

      setError(
        "Unable to connect to server. Please make sure Flask is running."
      );
    }
  };

  return (
    <div className="register-page login-page-original">

      {/* LEFT SIDE */}
      <div className="register-left login-left-original">

        <img
          src={govLogo}
          alt="SchemeMate logo"
          className="left-logo"
        />

        <h1>SchemeMate</h1>

        <h3>
          Welcome Back!
          <br />
          Continue to Find Government Schemes
        </h3>

        <img
          src={loginImg}
          alt="SchemeMate Login"
          className="register-illustration login-illustration-original"
        />

        <div className="left-features">
          <div>✔ 50+ Government Schemes</div>
          <div>✔ Smart Eligibility Checker</div>
          <div>✔ Quick & Secure Access</div>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="register-right login-right-original">

        <div className="register-card login-card-original">

          <div className="login-card-line"></div>

          <h2>Welcome Back 👋</h2>

          <p>
            Sign in to continue to SchemeMate.
          </p>

          {/* NEW WELCOME TEXT */}
          <p className="login-welcome-text">
            Access your personalized government scheme
            recommendations in one place.
          </p>

          {/* NEW SECURE LOGIN BADGE */}
          <div className="secure-login-badge">
            <FaLock />
            <span>Secure Login</span>
          </div>

          <div className="login-tabs">

            <div
              className={mode === "email" ? "tab active" : "tab"}
              onClick={() => switchMode("email")}
            >
              <FaEnvelope />
              <span>Email</span>
            </div>

            <div
              className={mode === "mobile" ? "tab active" : "tab"}
              onClick={() => switchMode("mobile")}
            >
              <FaMobileAlt />
              <span>Mobile</span>
            </div>

          </div>

          <label>
            {mode === "email" ? "Email Address" : "Mobile Number"}
            <span className="text-red-500"> *</span>
          </label>

          <div className="input-box">

            {mode === "email" ? (
              <FaEnvelope />
            ) : (
              <FaMobileAlt />
            )}

            <input
              type={mode === "email" ? "email" : "tel"}
              placeholder={
                mode === "email"
                  ? "Enter your email"
                  : "Enter your mobile number"
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLogin();
                }
              }}
              required
            />

          </div>

          <label>
            Password
            <span className="text-red-500"> *</span>
          </label>

          <div className="password-box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLogin();
                }
              }}
              required
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="eye-icon"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>

          </div>

          {/* ERROR */}
          {error && (
            <div className="bg-red-50 border border-red-300 text-red-700 rounded-xl px-4 py-3 mb-4 flex items-center gap-3">

              <FaExclamationTriangle className="text-xl text-red-500" />

              <div>
                <p className="font-semibold">
                  Login Failed
                </p>

                <p className="text-sm">
                  {error}
                </p>
              </div>

            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div className="bg-green-50 border border-green-300 text-green-700 rounded-xl px-4 py-3 mb-4 flex items-center gap-3">

              <span className="text-xl">✅</span>

              <div>
                <p className="font-semibold">
                  Login Successful!
                </p>

                <p className="text-sm">
                  Redirecting to SchemeMate...
                </p>
              </div>

            </div>
          )}

          <p
            className="forgot-password"
            onClick={() => navigate("/forgot-password")}
            style={{ cursor: "pointer" }}
          >
            Forgot Password?
          </p>

          {/* LOGIN BUTTON WITH ICON */}
          <button
            className="register-btn login-button-enhanced"
            onClick={handleLogin}
          >
            <FaSignInAlt />
            <span>Login</span>
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="google-btn">
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() => setError("Google Login failed.")}
              useOneTap={false}
              theme="outline"
              size="large"
              text="continue_with"
              shape="pill"
              width="100%"
            />
          </div>

          <p className="login-link">
            Don't have an account?
            <span onClick={() => navigate("/register")}>
              Register here
            </span>
          </p>

          {/* NEW SECURITY NOTE */}
          <div className="login-security-note">
            <FaLock />
            <span>
              Your login details are securely processed.
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}

