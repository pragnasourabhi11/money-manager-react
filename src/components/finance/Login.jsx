import { useState } from 'react';

// Login - User login form
function Login(props) {
  // props: onLogin, onGoToRegister
  var [email, setEmail] = useState('');
  var [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (email && password) {
      props.onLogin(email, password);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>💳 FinTrack</h2>
        <p className="subtitle">Sign in to manage your finances</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email / Username</label>
            <input
              type="text"
              placeholder="Enter your email or username"
              value={email}
              onChange={function (e) { setEmail(e.target.value); }}
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={function (e) { setPassword(e.target.value); }}
            />
          </div>
          <button type="submit" className="btn-primary">Login</button>
        </form>
        <div className="auth-link">
          Don't have an account?{' '}
          <span onClick={props.onGoToRegister}>Register here</span>
        </div>
      </div>
    </div>
  );
}

export default Login;
