'use client';

import Link from 'next/link';
import styles from './ResetSucc.module.css';

export default function ResetSuccess() {
  return (
    <div className={styles.rs_page}>
      <div className={styles.rs_card}>
        <div className={styles.rs_wrapper}>
          <div className={styles.rs_textWrapper}>
            <h1 className={styles.rs_heading}>Password Reset Successfully</h1>
            <p className={styles.rs_subHeading}>You can now log in with your new password.</p>
          </div>
          <Link href="/login">
            <button className={styles.rs_button}>Go back to Login</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
