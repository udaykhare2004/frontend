import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingInput from './FloatingInput';

const Signup = () => {
  const navigate = useNavigate();
  const [agency, setAgency] = useState('yes');

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen" style={{ padding: '25px 20px'}}>
      <h1>Create your PopX account</h1>
      
      <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', height: '100%', marginTop: '30px' }}>
        <div style={{ flex: 1 }}>
          <FloatingInput 
            id="fullName"
            label="Full Name"
            placeholder="Marry Doe"
            required
          />
          <FloatingInput 
            id="phone"
            type="tel"
            label="Phone number"
            placeholder="Marry Doe"
            required
          />
          <FloatingInput 
            id="email"
            type="email"
            label="Email address"
            placeholder="Marry Doe"
            required
          />
          <FloatingInput 
            id="password"
            type="password"
            label="Password"
            placeholder="Marry Doe"
            required
          />
          <FloatingInput 
            id="company"
            type="text"
            label="Company name"
            placeholder="Marry Doe"
          />

          <div style={{ marginTop: '5px' }}>
            <p style={{ fontSize: '14px', marginBottom: '10px' }}>Are you an Agency?<span style={{color: '#d63031'}}>*</span></p>
            <div className="radio-group">
              <label>
                <input 
                  type="radio" 
                  name="agency" 
                  value="yes" 
                  checked={agency === 'yes'}
                  onChange={() => setAgency('yes')}
                />
                Yes
              </label>
              <label>
                <input 
                  type="radio" 
                  name="agency" 
                  value="no" 
                  checked={agency === 'no'}
                  onChange={() => setAgency('no')}
                />
                No
              </label>
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Create Account
        </button>
      </form>
    </div>
  );
};

export default Signup;
