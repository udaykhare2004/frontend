import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingInput from './FloatingInput';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen">
      <h1>Signin to your PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ flex: 1 }}>
          <FloatingInput 
            id="email"
            type="email"
            label="Email Address"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <FloatingInput 
            id="password"
            type="password"
            label="Password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-secondary" style={{
           backgroundColor: (email && password) ? '#CBCBFF' : '#E0E0E0',
           color: (email && password) ? '#1D2226' : '#A0A0A0',
        }}>Login</button>
      </form>
    </div>
  );
};

export default Login;
