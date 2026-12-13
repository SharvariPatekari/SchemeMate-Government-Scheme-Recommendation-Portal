import React, { useState } from "react";
import "../styles/style.css";
import govLogo from "../assets/images/logo.jpg";
import registerImg from "../assets/images/register-illustration.png";
import { useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaMobileAlt,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("email");
  const [input, setInput] = useState("");

  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // =====================================================
  // SWITCH EMAIL / MOBILE
  // =====================================================

  const switchMode = (type) => {
    setMode(type);
    setInput("");
    setError("");
    setSuccess(false);
  };

  // =====================================================
// SEND OTP
// =====================================================

const handleSendOTP = async () => {
  setError("");
  setSuccess(false);

  if (!input.trim()) {
    setError("Please enter your registered email or mobile number.");
    return;
  }

  // EMAIL
  if (mode === "email") {
    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(input)) {
      setError("Enter a valid email address.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/forgot-password/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: input.trim().toLowerCase(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to send OTP.");
        return;
      }

      setSuccess(true);
      setStep(2);

      
    } catch (error) {
      console.error("Send OTP Error:", error);
      setError(
        "Unable to connect to the server. Please make sure Flask is running."
      );
    }

    return;
  }

  // MOBILE
  if (mode === "mobile") {
    const mobileRegex = /^[6-9]\d{9}$/;

    if (!mobileRegex.test(input)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    setError("Mobile OTP is not available yet. Please use email.");
  }
};


// =====================================================
// VERIFY OTP
// =====================================================

const handleVerifyOTP = async () => {
  setError("");
  setSuccess(false);

  if (!otp.trim()) {
    setError("Please enter the OTP.");
    return;
  }

  if (otp.length !== 6) {
    setError("Please enter a valid 6-digit OTP.");
    return;
  }

  if (mode !== "email") {
    setError("Please use email OTP verification.");
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:5000/api/forgot-password/verify-otp",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: input.trim().toLowerCase(),
          otp: otp.trim(),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || "Invalid OTP.");
      return;
    }

    setStep(3);
  } catch (error) {
    console.error("Verify OTP Error:", error);
    setError(
      "Unable to connect to the server. Please make sure Flask is running."
    );
  }
};


// =====================================================
// RESET PASSWORD
// =====================================================

const handleResetPassword = async () => {
  setError("");
  setSuccess(false);

  if (!newPassword.trim() || !confirmPassword.trim()) {
    setError("Please fill all required fields.");
    return;
  }

  if (newPassword.length < 6) {
    setError("Password must be at least 6 characters.");
    return;
  }

  if (newPassword !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  if (mode !== "email") {
    setError("Please use email password reset.");
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:5000/api/forgot-password/reset",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: input.trim().toLowerCase(),
          new_password: newPassword,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || "Failed to reset password.");
      return;
    }

    setSuccess(true);

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  } catch (error) {
    console.error("Reset Password Error:", error);
    setError(
      "Unable to connect to the server. Please make sure Flask is running."
    );
  }
};
  // =====================================================
  // BACK TO LOGIN
  // =====================================================

  const handleBackToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="register-page">

      {/* =====================================================
          LEFT SIDE
      ====================================================== */}

      <div className="register-left">

        <img
          src={govLogo}
          alt="SchemeMate logo"
          className="left-logo"
        />

        <h1>
          SchemeMate
        </h1>

        <h3>
          Find Government Schemes
          <br />
          in Minutes
        </h3>

        <img
          src={registerImg}
          alt="SchemeMate"
          className="register-illustration"
        />

        <div className="left-features">

          <div>
            ✔ 50+ Government Schemes
          </div>

          <div>
            ✔ Smart Eligibility Checker
          </div>

          <div>
            ✔ Quick & Secure Access
          </div>

        </div>

      </div>

      {/* =====================================================
          RIGHT SIDE
      ====================================================== */}

      <div className="register-right">

        <div className="register-card">

          {/* =====================================================
              STEP 1
          ====================================================== */}

          {step === 1 && (
            <>
              <h2>
                Forgot Password?
              </h2>

              <p>
                Don't worry! We'll help you reset your password.
              </p>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: "14px",
                  marginTop: "8px",
                  marginBottom: "18px",
                }}
              >
                Enter your registered email or mobile number to
                receive an OTP.
              </p>

              {/* EMAIL / MOBILE TABS */}

              <div className="login-tabs">

                <div
                  className={
                    mode === "email"
                      ? "tab active"
                      : "tab"
                  }
                  onClick={() => switchMode("email")}
                >
                  <FaEnvelope />

                  <span>
                    Email
                  </span>
                </div>

                <div
                  className={
                    mode === "mobile"
                      ? "tab active"
                      : "tab"
                  }
                  onClick={() => switchMode("mobile")}
                >
                  <FaMobileAlt />

                  <span>
                    Mobile
                  </span>
                </div>

              </div>

              {/* INPUT LABEL */}

              <label>
                {mode === "email"
                  ? "Email Address"
                  : "Mobile Number"}

                <span className="text-red-500">
                  {" "}*
                </span>
              </label>

              {/* INPUT */}

              <div className="input-box">

                {mode === "email" ? (
                  <FaEnvelope />
                ) : (
                  <FaMobileAlt />
                )}

                <input
                  type={
                    mode === "email"
                      ? "email"
                      : "tel"
                  }
                  placeholder={
                    mode === "email"
                      ? "Enter your email"
                      : "Enter your mobile number"
                  }
                  value={input}
                  onChange={(e) =>
                    setInput(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSendOTP();
                    }
                  }}
                />

              </div>

              {/* ERROR */}

              {error && (
                <div className="bg-red-50 border border-red-300 text-red-700 rounded-xl px-4 py-3 mb-4 flex items-center gap-3">

                  <FaExclamationTriangle className="text-xl text-red-500" />

                  <div>

                    <p className="font-semibold">
                      Error
                    </p>

                    <p className="text-sm">
                      {error}
                    </p>

                  </div>

                </div>
              )}

              {/* SEND OTP */}

              <button
                  className="register-btn"
                  onClick={handleSendOTP}
                  style={{ marginTop: "15px" }}
                >
                  Send OTP
                </button>

              {/* BACK TO LOGIN */}

              <p className="login-link">

                <span
                  onClick={handleBackToLogin}
                  style={{
                    cursor: "pointer",
                  }}
                >
                  <FaArrowLeft
                    style={{
                      display: "inline",
                      marginRight: "6px",
                    }}
                  />
                  Back to Login
                </span>

              </p>
            </>
          )}

          {/* =====================================================
              STEP 2 - OTP
          ====================================================== */}

          {step === 2 && (
            <>
              <h2>
                Verify OTP
              </h2>

              <p>
                Enter the 6-digit OTP sent to your
                {mode === "email"
                  ? " email address."
                  : " mobile number."}
              </p>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: "14px",
                  marginTop: "8px",
                  marginBottom: "18px",
                }}
              >
                OTP verification is ready to be connected
                with your backend.
              </p>

              {/* OTP */}

              <label>
                Enter OTP
                <span className="text-red-500">
                  {" "}*
                </span>
              </label>

              <div className="input-box">

                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  maxLength="6"
                  value={otp}
                  onChange={(e) =>
                    setOtp(
                      e.target.value.replace(/\D/g, "")
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleVerifyOTP();
                    }
                  }}
                />

              </div>

              {/* ERROR */}

              {error && (
                <div className="bg-red-50 border border-red-300 text-red-700 rounded-xl px-4 py-3 mb-4 flex items-center gap-3">

                  <FaExclamationTriangle className="text-xl text-red-500" />

                  <div>

                    <p className="font-semibold">
                      Error
                    </p>

                    <p className="text-sm">
                      {error}
                    </p>

                  </div>

                </div>
              )}

              {/* VERIFY */}

              <button
                className="register-btn"
                onClick={handleVerifyOTP}
              >
                Verify OTP
              </button>

              {/* BACK */}

              <p className="login-link">

                <span
                  onClick={() => {
                    setStep(1);
                    setOtp("");
                    setError("");
                  }}
                  style={{
                    cursor: "pointer",
                  }}
                >
                  ← Change Email / Mobile
                </span>

              </p>
            </>
          )}

          {/* =====================================================
              STEP 3 - NEW PASSWORD
          ====================================================== */}

          {step === 3 && (
            <>
              <h2>
                Create New Password
              </h2>

              <p>
                Set a new password for your SchemeMate account.
              </p>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: "14px",
                  marginTop: "8px",
                  marginBottom: "18px",
                }}
              >
                Your password must contain at least 6 characters.
              </p>

              {/* NEW PASSWORD */}

              <label>
                New Password
                <span className="text-red-500">
                  {" "}*
                </span>
              </label>

              <div className="password-box">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(e.target.value)
                  }
                />

                <span
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="eye-icon"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </span>

              </div>

              {/* CONFIRM PASSWORD */}

              <label>
                Confirm Password
                <span className="text-red-500">
                  {" "}*
                </span>
              </label>

              <div className="password-box">

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                />

                <span
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="eye-icon"
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </span>

              </div>

              {/* ERROR */}

              {error && (
                <div className="bg-red-50 border border-red-300 text-red-700 rounded-xl px-4 py-3 mb-4 flex items-center gap-3">

                  <FaExclamationTriangle className="text-xl text-red-500" />

                  <div>

                    <p className="font-semibold">
                      Error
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

                  <span className="text-xl">
                    ✅
                  </span>

                  <div>

                    <p className="font-semibold">
                      Password Reset Successful!
                    </p>

                    <p className="text-sm">
                      Redirecting to Login...
                    </p>

                  </div>

                </div>
              )}

              {/* RESET PASSWORD */}

              <button
                className="register-btn"
                onClick={handleResetPassword}
              >
                Reset Password
              </button>

              {/* BACK TO LOGIN */}

              <p className="login-link">

                <span
                  onClick={handleBackToLogin}
                  style={{
                    cursor: "pointer",
                  }}
                >
                  <FaArrowLeft
                    style={{
                      display: "inline",
                      marginRight: "6px",
                    }}
                  />
                  Back to Login
                </span>

              </p>

            </>
          )}

        </div>

      </div>

    </div>
  );
}