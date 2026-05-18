import { useState } from 'react';

  function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function handleLogin() {
      const response = await fetch ('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if(data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', data.username);
        window.location.href = '/';
      } else {
        setMessage(data.message);
      }
    }

    return (
      <div className="auth-container">
        <h2>LOGIN</h2>
        <input type="text" placeholder="username" value={username} onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={handleLogin}>Login</button>
        <p>{message}</p>
      </div>
    )
  }

  export default Login;