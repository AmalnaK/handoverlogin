'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Login.module.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      alert('Please enter your email address');
      return;
    }
    if (!password.trim()) {
      alert('Please enter your password');
      return;
    }
    router.push('/dashboard');
  };

  return (
    <main className={styles['lean-loginPage']}>
      <div className={styles['lean-card']}>
        <div className={styles['lean-logo']}>
          <img src="/faydnlogo.png" alt="Fydn Logo" />
        </div>
        <h2 className={styles['lean-title']}>Enter Login Details</h2>
        <p className={styles['lean-subtitle']}>Welcome back!</p>
        <form onSubmit={handleSubmit} className={styles['lean-form']}>
          <label className={styles['lean-label']} htmlFor="email">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            className={styles['lean-input']}
            placeholder="email@domain"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className={styles['lean-label']} htmlFor="password" style={{ marginTop: '1rem' }}>
            Password
          </label>
          <input
            type="password"
            id="password"
            className={styles['lean-input']}
            placeholder="Enter your password*"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className={styles['lean-rememberForgotWrapper']}>
            <label className={styles['lean-remember']}>
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                className={styles['lean-checkbox']}
              />
              Remember Password
            </label>
            <button
              type="button"
              className={styles['lean-forgotBtn']}
              onClick={() => router.push('/forgot-password')}
            >
              Forgot Password?
            </button>
          </div>
          <button type="submit" className={styles['lean-continueBtn']}>
            Continue
          </button>
        </form>
        <div className={styles['lean-divider']}>
          <span>or</span>
        </div>
        <button
          type="button"
          className={styles['lean-ssoBtn']}
          onClick={() => alert('Login with SSO')}
        >
          Login with SSO
        </button>
        <a href="#" className={styles['lean-helpLink']}>
          Get help with your account
        </a>
        <a href="#" className={styles['lean-termsLink']}>
          Terms & Privacy
        </a>
      </div>
    </main>
  );
}

export default dynamic(() => Promise.resolve(LoginPage), { ssr: false });
