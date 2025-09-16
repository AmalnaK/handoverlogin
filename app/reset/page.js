"use client";

import styles from "./Reset.module.css";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ResetPassPage() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const searchParams = useSearchParams();
  const tokenFromUrl = searchParams.get("token");
  const token = tokenFromUrl || localStorage.getItem("resetToken");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!token) {
      alert("Invalid link.");
      return;
    }

    localStorage.removeItem("resetToken");
    window.location.href = "/reset-successful";
  };

  return (
    <div className={styles.reset_page}>
      <div className={styles.reset_card}>
        <div className={styles.reset_outerWrapper}>
          <div className={styles.reset_wrapper1}>
            <div className={styles.reset_wrapperA}>
              <h1 className={styles.reset_heading}>Reset Password</h1>
              <p className={styles.reset_subheading}>
                Use this form to Reset your password
              </p>
            </div>

            <div className={styles.reset_wrapperB}>
              <label className={styles.reset_label}>New Password</label>
              <input
                className={styles.reset_input}
                type="password"
                placeholder="Enter your password *"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <label className={styles.reset_label}>Re-Enter Password</label>
              <input
                className={styles.reset_input}
                type="password"
                placeholder="Enter your password *"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <small className={styles.reset_small}>
                Must be at least 6 characters.
              </small>
            </div>

            <button
              className={styles.reset_button}
              type="submit"
              onClick={handleSubmit}
            >
              Submit
            </button>

            <p className={styles.reset_backLink}>
              Go back to the{" "}
              <Link href="/login" className={styles.reset_loginLink}>
                Login
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
