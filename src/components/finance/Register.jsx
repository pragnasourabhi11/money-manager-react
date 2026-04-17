import { useState } from 'react';

// Register - User registration form
function Register(props) {
  // props: onRegister, onGoToLogin
  var [fullName, setFullName] = useState('');
  var [email, setEmail] = useState('');
  var [username, setUsername] = useState('');
  var [password, setPassword] = useState('');
  var [confirmPassword, setConfirmPassword] = useState('');
  var [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!fullName || !email || !username || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    props.onRegister({ fullName: fullName, email: email, username: username, password: password });
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="subtitle">Start tracking your finances today</p>
        {error && <div style={{ color: '#c53030', fontSize: '13px', marginBottom: '12px', textAlign: 'center' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" value={fullName} onChange={function (e) { setFullName(e.target.value); }} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={function (e) { setEmail(e.target.value); }} />
          </div>
          <div className="form-group">
            <label>Username</label>
            <input type="text" placeholder="Choose a username" value={username} onChange={function (e) { setUsername(e.target.value); }} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Create a password" value={password} onChange={function (e) { setPassword(e.target.value); }} />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" placeholder="Re-enter password" value={confirmPassword} onChange={function (e) { setConfirmPassword(e.target.value); }} />
          </div>
          <button type="submit" className="btn-primary">Register</button>
        </form>
        <div className="auth-link">
          Already have an account?{' '}
          <span onClick={props.onGoToLogin}>Login here</span>
        </div>
      </div>
    </div>
  );
}

export default Register;
