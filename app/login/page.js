"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./Login.module.css";

async function sha256(str) {
  const data = new TextEncoder().encode(str);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem("bufferEmail");
      if (savedEmail) {
        setEmail(savedEmail);
        setRemember(true);
      }
    } catch {}
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Email and password are required");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        try {
          if (remember) {
            localStorage.setItem("bufferEmail", email);
            const pwdHash = await sha256(password);
            localStorage.setItem("bufferPasswordHash", pwdHash);
          } else {
            localStorage.removeItem("bufferEmail");
            localStorage.removeItem("bufferPasswordHash");
          }
        } catch {}
        router.push(data.redirectTo || "/main-dashboard");
      } else {
        setError(data.error || "Invalid email or password");
      }
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles["lean-loginPage"]}>
      <div className={styles["lean-card"]}>
        <div className={styles["lean-cardWrapper"]}>
          <div className={styles["lean-logo"]}>
            <img src="/faydnlogo.svg" alt="Faydn Logo" />
          </div>

          <div className={styles["lean-headingWrapper"]}>
            <h2 className={styles["lean-title"]}>Enter Login Details</h2>
            <p className={styles["lean-subtitle"]}>Welcome back!</p>
          </div>

          {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}

          <form onSubmit={handleSubmit} className={styles["lean-form"]}>
            <label className={styles["lean-label"]} htmlFor="email">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className={styles["lean-input"]}
              placeholder="email@domain"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label
              className={styles["lean-label"]}
              htmlFor="password"
              style={{ marginTop: "1rem" }}
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className={styles["lean-input"]}
              placeholder="Enter your password *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className={styles["lean-rememberForgotWrapper"]}>
              <label className={styles["lean-remember"]}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                  className={styles["lean-checkbox"]}
                />
                Remember Password
              </label>
              <button
                type="button"
                className={styles["lean-forgotBtn"]}
                onClick={() => router.push("/forgot-password")}
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className={styles["lean-continueBtn"]}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Continue"}
            </button>
          </form>

          <div className={styles["lean-divider"]}>
            <div className={styles["lean-divider-line"]}></div>
            <span className={styles["lean-divider-text"]}>or</span>
            <div className={styles["lean-divider-line"]}></div>
          </div>

          <button
            type="button"
            className={styles["lean-ssoBtn"]}
            onClick={() => alert("Login with SSO")}
          >
            Login with SSO
          </button>

          <div className={styles["lean-footerLinks"]}>
            <a href="#" className={styles["lean-helpLink"]}>
              Get help with your account
            </a>
            <a href="#" className={styles["lean-termsLink"]}>
              Terms & Privacy
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

export default dynamic(() => Promise.resolve(LoginPage), { ssr: false });
