import React, { useState } from 'react';
import './Auth.css';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Student');
  const [password, setPassword] = useState('');

  const { signup } = useAuth();
  const [error, setError] = React.useState('');

  const handleSignUp = () => {
    setError('');
    if (!name || !email || !password) return setError('Please fill all fields');

    const res = signup({ name, email, password, role });
    if (res?.error) return setError(res.error);

    // successful — navigate to dashboard by role
    if (role === 'Student') window.location.href = '/student';
    else if (role === 'Employer') window.location.href = '/employer';
    else window.location.href = '/officer';
  };

  return (
    <div className="auth-root">
      <div className="auth-container" role="main">
      <h1>Placement Interaction System</h1>
      <p>Access your placement portal</p>

      <div className="auth-form" aria-live="polite">
        {error && <div className="form-error" role="alert">{error}</div>}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>Student</option>
          <option>Employer</option>
          <option>Placement Officer</option>
        </select>
        <input
          type="password"
          placeholder="Confirm your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button className="primary-btn" onClick={handleSignUp}>Sign Up</button>
      </div>
      </div>
    </div>
  );
}