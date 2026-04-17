import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="screen" style={{ justifyContent: 'flex-end', paddingBottom: '40px' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ marginBottom: '15px' }}>Welcome to PopX</h1>
        <p className="subtitle" style={{ fontSize: '18px', maxWidth: '300px' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <Link to="/signup" className="btn btn-primary">Create Account</Link>
        <Link to="/login" className="btn btn-secondary">Already Registered? Login</Link>
      </div>
    </div>
  );
};

export default Landing;
