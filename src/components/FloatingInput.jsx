import React from 'react';

const FloatingInput = ({ label, type = 'text', placeholder = ' ', id, required = false, value, onChange }) => {
  return (
    <div className="input-group">
      <input 
        type={type} 
        id={id}
        name={id}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
      />
      <label htmlFor={id}>{label}{required && <span style={{color: '#d63031'}}>*</span>}</label>
    </div>
  );
};

export default FloatingInput;
