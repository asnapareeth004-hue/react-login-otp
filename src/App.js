import React, { useState } from 'react';
import './App.css';

function App() {
  const [page, setPage] = useState('login');
  const [loginId, setLoginId] = useState('');
  const [loginPwd, setLoginPwd] = useState('');
  const [loginMessage, setLoginMessage] = useState('');

  const [reg, setReg] = useState({ fullName: '', studentId: '', email: '', password: '', confirmPassword: '' });
  const [regErrors, setRegErrors] = useState({});
  const [otpSent, setOtpSent] = useState(null);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpMessage, setOtpMessage] = useState('');

  const validatePasswordRules = (pw) => {
    const errors = [];
    if (!pw || pw.length < 8) errors.push('Minimum length: 8');
    if (!/[A-Z]/.test(pw)) errors.push('At least one uppercase letter');
    if (!/[a-z]/.test(pw)) errors.push('At least one lowercase letter');
    if (!/[0-9]/.test(pw)) errors.push('At least one digit');
    if (!/[!@#$%^&*(),.?":{}|<>[\]\\/;\'`~_-]/.test(pw)) errors.push('At least one special character');
    return errors;
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    const errors = {};
    if (!reg.fullName.trim()) errors.fullName = 'Full name required';
    if (!reg.studentId.trim()) errors.studentId = 'Student ID required';
    if (!reg.email.trim()) errors.email = 'Email required';

    const pwErrors = validatePasswordRules(reg.password);
    if (pwErrors.length) errors.password = pwErrors.join('; ');
    if (reg.password !== reg.confirmPassword) errors.confirmPassword = 'Passwords do not match';

    setRegErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    setOtpSent(otp);
    console.log('Demo OTP:', otp);

    setPage('otp');
    setOtpMessage('OTP sent (simulated). Check console for OTP.');
  };

  const handleSubmitOtp = (e) => {
    e.preventDefault();
    if (enteredOtp === otpSent) {
      setOtpMessage('Registration complete. Redirecting to login...');
      setReg({ fullName: '', studentId: '', email: '', password: '', confirmPassword: '' });
      setEnteredOtp('');
      setOtpSent(null);
      setPage('login');
      setLoginMessage('Registration complete. Please login.');
    } else {
      setOtpMessage('Invalid OTP. Please try again.');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginMessage('Login successful.');
  };

  const updateRegField = (field, value) => {
    setReg(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="app-root">
      <div className="card">
        {page === 'login' && (
          <div>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
              <label>Student ID</label>
              <input value={loginId} onChange={e => setLoginId(e.target.value)} placeholder="Student ID" />

              <label>Password</label>
              <input type="password" value={loginPwd} onChange={e => setLoginPwd(e.target.value)} placeholder="Password" />

              <div className="buttons">
                <button type="submit">Login</button>
                <button type="button" onClick={() => { setPage('register'); setLoginMessage(''); }}>Register</button>
              </div>
            </form>
            {loginMessage && <p className="success">{loginMessage}</p>}
          </div>
        )}

        {page === 'register' && (
          <div>
            <h2>Register</h2>
            <form onSubmit={handleSendOtp}>
              <label>Full Name</label>
              <input value={reg.fullName} onChange={e => updateRegField('fullName', e.target.value)} />
              {regErrors.fullName && <div className="error">{regErrors.fullName}</div>}

              <label>Student ID</label>
              <input value={reg.studentId} onChange={e => updateRegField('studentId', e.target.value)} />
              {regErrors.studentId && <div className="error">{regErrors.studentId}</div>}

              <label>Email ID</label>
              <input value={reg.email} onChange={e => updateRegField('email', e.target.value)} />
              {regErrors.email && <div className="error">{regErrors.email}</div>}

              <label>Password</label>
              <input type="password" value={reg.password} onChange={e => updateRegField('password', e.target.value)} />
              {regErrors.password && <div className="error">{regErrors.password}</div>}

              <label>Confirm Password</label>
              <input type="password" value={reg.confirmPassword} onChange={e => updateRegField('confirmPassword', e.target.value)} />
              {regErrors.confirmPassword && <div className="error">{regErrors.confirmPassword}</div>}

              <div className="buttons">
                <button type="submit">Send OTP</button>
                <button type="button" onClick={() => setPage('login')}>Back to Login</button>
              </div>
            </form>

            <div className="pw-hint">
              <strong>Password rules:</strong>
              <ul>
                <li>Minimum length 8</li>
                <li>At least one uppercase letter</li>
                <li>At least one lowercase letter</li>
                <li>At least one digit</li>
                <li>At least one special character</li>
              </ul>
            </div>
          </div>
        )}

        {page === 'otp' && (
          <div>
            <h2>OTP Confirmation</h2>
            <p className="info">{otpMessage}</p>

            <form onSubmit={handleSubmitOtp}>
              <label>Enter OTP</label>
              <input value={enteredOtp} onChange={e => setEnteredOtp(e.target.value)} placeholder="6-digit OTP" />

              <div className="buttons">
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setPage('register')}>Back to Register</button>
              </div>
            </form>

            {otpSent && (
              <div className="demo-otp">Demo OTP: <strong>{otpSent}</strong></div>
            )}
          </div>
        )}
      </div>

      <footer className="footer">Simple demo — no backend. OTP is simulated.</footer>
    </div>
  );
}

export default App;
