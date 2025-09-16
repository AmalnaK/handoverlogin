"use client";

import styles from "./ForgotPassword.module.css";
import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async () => {
    setMessage("");
    if (!email) {
      setMessage("Please enter your email");
      return;
    }

    try {
      const res = await fetch("/api/send-reset-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("resetToken", data.token);
        setMessage("Check your email. Reset link sent.");
      } else {
        setMessage(data.error);
      }
    } catch {
      setMessage("Something went wrong");
    }
  };

  return (
    <main className={styles.fpMain}>
      <div className={styles.fpCard}>
        <div className={styles.fpMainWrapper}>
          <h1 className={styles.fpHeading}>Reset password</h1>
          <p className={styles.fpSubHeading}>
            Enter your email to reset your password.
          </p>
          <div className={styles.fpFormWrapper}>
            <label htmlFor="email" className={styles.fpInputLabel}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@domain"
              className={styles.fpInputField}
            />
            <button
              type="button"
              className={styles.fpResetButton}
              onClick={handleReset}
            >
              Reset password
            </button>
            {message && (
              <p style={{ color: message.includes("sent") ? "green" : "red" }}>
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
