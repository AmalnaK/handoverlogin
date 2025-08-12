'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Enterorg.module.css';

function LoginPage() {
  const [org, setOrg] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!org.trim()) {
      setError('Please enter your organization name');
      return;
    }
    setError('');
    router.push('/login');
  };

  return (
    <main className={styles.OrgPage}>
      <div className={styles.card}>
        <h1 className={styles.leanlogo}>
          <img src="/leanlogo.svg" alt="Lean Logo" />
        </h1>
        <h2 className={styles.title}>Enter organization</h2>
        <p className={styles.subtitle}>Welcome back!</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label} htmlFor="orgEmail">
            Email Your Organization Name
          </label>
          <input
            type="text"
            className={styles.input}
            placeholder="Organization Name"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
          />
          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.continueBtn}>
            Continue
          </button>
        </form>

        <div className={styles.divider}>
          <span>or</span>
        </div>

        <button
          type="button"
          className={styles.ssoBtn}
          onClick={() => alert('Login with SSO')}
        >
          Login with SSO
        </button>

        <a href="#" className={styles.helpLink}>
          Get help with your account
        </a>
        <a href="#" className={styles.termsLink}>
          Terms & Privacy
        </a>
      </div>
    </main>
  );
}

export default dynamic(() => Promise.resolve(LoginPage), { ssr: false });