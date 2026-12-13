
import React, { useState } from "react";
import "../styles/style.css";
import { useNavigate, Link } from "react-router-dom";
import govLogo from "../assets/images/logo.jpg";
import registerImg from "../assets/images/register-illustration.png";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaEye,
  FaEyeSlash,
  FaExclamationTriangle,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);

  // PASSWORD VALIDATION RULES

  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: form.password.length >= 8,
    },
    {
      label: "One uppercase letter (A-Z)",
      valid: /[A-Z]/.test(form.password),
    },
    {
      label: "One lowercase letter (a-z)",
      valid: /[a-z]/.test(form.password),
    },
    {
      label: "One number (0-9)",
      valid: /\d/.test(form.password),
    },
    {
      label: "One special character (@, #, $, etc.)",
      valid: /[^A-Za-z0-9\s]/.test(form.password),
    },
  ];

  const passwordIsValid = passwordRules.every(
    (rule) => rule.valid
  );

  const passwordsMatch =
    form.password.length > 0 &&
    form.password === form.confirmPassword;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess(false);
  };

  // NORMAL REGISTER

  const handleRegister = async () => {
    setError("");
    setSuccess(false);

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.mobile.trim() ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError("Please fill all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    const mobileRegex = /^[6-9]\d{9}$/;

    if (!mobileRegex.test(form.mobile.trim())) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!passwordIsValid) {
      setPasswordTouched(true);
      setError(
        "Your password must satisfy all the password requirements."
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setConfirmTouched(true);
      setError("Passwords do not match.");
      return;
    }

    if (!agree) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            mobile: form.mobile.trim(),
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);

        setTimeout(() => {
          navigate("/login");
        }, 1200);
      } else {
        setError(data.message || "Registration failed.");
      }
    } catch (error) {
      console.error(error);
      setError("Unable to connect to the server. Please try again.");
    }
  };

  // GOOGLE REGISTER

  const handleGoogleRegister = async (credentialResponse) => {
    setError("");
    setSuccess(false);

    if (!agree) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    if (!credentialResponse?.credential) {
      setError("Google authentication failed. Please try again.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/google-login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            credential: credentialResponse.credential,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        setSuccess(true);

        setTimeout(() => {
          navigate("/");
        }, 1200);
      } else {
        setError(
          data.message || "Google registration failed."
        );
      }
    } catch (error) {
      console.error(error);
      setError("Unable to connect to the server. Please try again.");
    }
  };

  return (
    <div className="register-page">
      {/* LEFT SIDE */}

      <div className="register-left">
        <img src={govLogo} alt="SchemeMate logo" className="left-logo" />

        <h1>SchemeMate</h1>

        <h3>
          Find Government Schemes
          <br />
          in Minutes
        </h3>

        <img
          src={registerImg}
          alt="SchemeMate illustration"
          className="register-illustration"
        />

        <div className="left-features">
          <div>✔ 50+ Government Schemes</div>
          <div>✔ Smart Eligibility Checker</div>
          <div>✔ Quick & Secure Access</div>
        </div>
      </div>

      {/* RIGHT SIDE */}

      <div className="register-right">
        <div className="register-card">
          <h2>Create Account</h2>

          <p>Join SchemeMate and start exploring schemes.</p>

          <p
            style={{
              color: "#6b7280",
              fontSize: "14px",
              marginTop: "8px",
              marginBottom: "18px",
            }}
          >
            Fields marked with{" "}
            <span style={{ color: "red" }}>*</span> are mandatory.
          </p>

          <div className="register-grid">
            {/* FULL NAME */}

            <div className="full-width">
              <label>
                Full Name <span className="text-red-500">*</span>
              </label>

              <div className="input-box">
                <FaUser />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}

            <div>
              <label>
                Email <span className="text-red-500">*</span>
              </label>

              <div className="input-box">
                <FaEnvelope />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* MOBILE */}

            <div>
              <label>
                Mobile Number{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="input-box">
                <FaPhoneAlt />

                <input
                  type="tel"
                  name="mobile"
                  placeholder="9876543210"
                  value={form.mobile}
                  onChange={handleChange}
                  autoComplete="tel"
                  maxLength={10}
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div>
              <label>
                Password <span className="text-red-500">*</span>
              </label>

              <div className="password-box">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password"
                  value={form.password}
                  onChange={handleChange}
                  onFocus={() => setPasswordTouched(true)}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="eye-icon"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {/* PASSWORD REQUIREMENTS */}

              {passwordTouched && (
                <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <p className="mb-2 text-sm font-semibold text-gray-700">
                    Password requirements
                  </p>

                  <div className="space-y-2">
                    {passwordRules.map((rule) => (
                      <div
                        key={rule.label}
                        className={`flex items-center gap-2 text-xs ${
                          rule.valid
                            ? "text-green-700"
                            : "text-gray-500"
                        }`}
                      >
                        {rule.valid ? (
                          <FaCheckCircle />
                        ) : (
                          <FaTimesCircle />
                        )}

                        <span>{rule.label}</span>
                      </div>
                    ))}
                  </div>

                  {form.password.length > 0 && (
                    <p
                      className={`mt-3 text-xs font-semibold ${
                        passwordIsValid
                          ? "text-green-700"
                          : "text-orange-600"
                      }`}
                    >
                      {passwordIsValid
                        ? "Strong password requirements satisfied"
                        : "Please complete all requirements"}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* CONFIRM PASSWORD */}

            <div>
              <label>
                Confirm Password{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="password-box">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  onFocus={() => setConfirmTouched(true)}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="eye-icon"
                  onClick={() =>
                    setShowConfirm((previous) => !previous)
                  }
                  aria-label={
                    showConfirm
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {confirmTouched && form.confirmPassword.length > 0 && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    passwordsMatch
                      ? "text-green-700"
                      : "text-red-600"
                  }`}
                >
                  {passwordsMatch
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}
            </div>
          </div>

          {/* TERMS */}

          <div className="terms-box">
            <label>
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />

              {" "}I agree to the{" "}

              <Link to="/terms-and-conditions" className="terms-link">
                Terms & Conditions
              </Link>

              <span className="required-star">*</span>
            </label>
          </div>

          {/* ERROR */}

          {error && (
            <div
              role="alert"
              className="bg-red-50 border border-red-300 text-red-700 rounded-xl px-4 py-3 mb-4 flex items-center gap-3"
            >
              <FaExclamationTriangle className="text-xl text-red-500 shrink-0" />

              <div>
                <p className="font-semibold">Registration Failed</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* SUCCESS */}

          {success && (
            <p
              role="status"
              style={{
                background: "#dcfce7",
                color: "#166534",
                border: "1px solid #86efac",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "15px",
                textAlign: "center",
                fontWeight: "600",
              }}
            >
              ✅ Registration Successful!
            </p>
          )}

          {/* REGISTER BUTTON */}

          <button
            type="button"
            className="register-btn"
            onClick={handleRegister}
            disabled={success}
          >
            Create Account
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          {/* GOOGLE REGISTER */}

          <div className="google-btn">
            <GoogleLogin
              onSuccess={handleGoogleRegister}
              onError={() =>
                setError("Google registration failed.")
              }
              useOneTap={false}
              theme="outline"
              size="large"
              text="continue_with"
              shape="pill"
              width="100%"
            />
          </div>

          <p className="login-link">
            Already have an account?

            <span onClick={() => navigate("/login")}>
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
