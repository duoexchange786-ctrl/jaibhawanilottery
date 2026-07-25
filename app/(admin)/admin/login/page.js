'use client';
import { useActionState } from 'react';
import { loginAction } from '../actions';

const initialState = { error: null };

export default function AdminLogin() {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --bg: #09090b;
          --primary: #f5cc02;
          --accent: #ff007f;
          --card-bg: rgba(30, 41, 59, 0.4);
          --border: rgba(255, 255, 255, 0.08);
          --text: #f8fafc;
          --text-muted: #94a3b8;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Outfit', sans-serif;
          background: radial-gradient(circle at 50% 50%, #1e1b4b, #09090b);
          color: var(--text);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          overflow: hidden;
          position: relative;
        }

        /* Background glow elements */
        .glow-1 {
          position: absolute;
          top: -10%;
          left: -10%;
          width: 50vw;
          height: 50vw;
          background: var(--primary);
          filter: blur(120px);
          opacity: 0.15;
          pointer-events: none;
          border-radius: 50%;
        }

        .glow-2 {
          position: absolute;
          bottom: -10%;
          right: -10%;
          width: 50vw;
          height: 50vw;
          background: var(--accent);
          filter: blur(120px);
          opacity: 0.15;
          pointer-events: none;
          border-radius: 50%;
        }

        .login-container {
          width: 100%;
          max-width: 420px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid var(--border);
          border-radius: 20px;
          backdrop-filter: blur(10px);
          padding: 40px;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
          position: relative;
          z-index: 10;
          animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .header {
          text-align: center;
          margin-bottom: 35px;
        }

        .header h1 {
          font-size: 26px;
          font-weight: 800;
          margin-bottom: 8px;
          color: var(--text);
        }

        .header p {
          color: var(--text-muted);
          font-size: 14px;
        }

        .form-group {
          margin-bottom: 24px;
        }

        .form-group label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 8px;
        }

        .form-control {
          width: 100%;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px 16px;
          color: var(--text);
          font-family: inherit;
          font-size: 15px;
          transition: all 0.2s ease;
        }

        .form-control:focus {
          outline: none;
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 0 0 3px rgba(245, 204, 2, 0.15);
        }

        .error-msg {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 10px;
          padding: 12px 16px;
          color: #f87171;
          font-size: 14px;
          margin-bottom: 24px;
          text-align: center;
        }

        .btn-submit {
          width: 100%;
          background: linear-gradient(135deg, var(--primary), #eab308);
          color: #000;
          border: none;
          border-radius: 10px;
          padding: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(245, 204, 2, 0.2);
        }

        .btn-submit:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 15px rgba(245, 204, 2, 0.3);
        }

        .btn-submit:active {
          transform: translateY(0);
        }

        .back-home {
          display: block;
          text-align: center;
          margin-top: 24px;
          font-size: 14px;
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .back-home:hover {
          color: var(--primary);
        }
      `}} />
      <div className="glow-1"></div>
      <div className="glow-2"></div>

      <div className="login-container">
        <div className="header">
          <h1>Admin Console</h1>
          <p>BhawaniLottery.com Management</p>
        </div>

        {state?.error && (
          <div className="error-msg">{state.error}</div>
        )}

        <form action={formAction}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" className="form-control" placeholder="Enter admin username" required autoComplete="off" />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" className="form-control" placeholder="Enter admin password" required />
          </div>

          <button type="submit" className="btn-submit" disabled={isPending}>
            {isPending ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <a href="/" className="back-home">&larr; Back to Main Site</a>
      </div>
    </>
  );
}
