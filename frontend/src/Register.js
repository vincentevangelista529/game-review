import { useState } from 'react';

  function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function handleRegister() {
      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: { 'Content-Type':  'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await response.json();
      setMessage(data.message);

      if(data.success) {
        window.location.href = '/login';
      }
    }

    return(
      <div className="auth-container">
        <h2>REGISTER</h2>
        <input type="text" placeholder="username" value={username} onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={handleRegister}>Register</button>
        <p>{message}</p>
      </div>
    )
  }

  export default Register;