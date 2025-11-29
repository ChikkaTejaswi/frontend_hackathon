import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student');
  const navigate = useNavigate();

  const { login } = useAuth();
  const [error, setError] = React.useState('');

  const handleLogin = () => {
    setError('');
    if (!email) return setError('Please enter your email');
    if (!password) return setError('Please enter your password');

    const result = login({ email, role });
    if (result?.error) return setError(result.error);

    // navigate by role
    if (role === 'Student') navigate('/student');
    else if (role === 'Employer') navigate('/employer');
    else if (role === 'Placement Officer') navigate('/officer');
  };

  return (
    <div className="auth-root">
      <div className="auth-container" role="main">
      <h1>Placement Interaction System</h1>
      <p>Access your placement portal</p>

      <div className="auth-form" aria-live="polite">
        {error && <div className="form-error" role="alert">{error}</div>}
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>Student</option>
          <option>Employer</option>
          <option>Placement Officer</option>
        </select>
        <button className="primary-btn" onClick={handleLogin}>Login</button>
      </div>

      </div>
    </div>
  );
}