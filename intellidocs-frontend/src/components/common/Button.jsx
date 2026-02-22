import React from 'react';
const Button = ({ children, onClick, type = 'button', className = '', disabled = false, loading = false }) => (
  <button type={type} onClick={onClick} disabled={disabled || loading} className={`btn ${className}`}>
    {loading && <span className="spinner-border spinner-border-sm me-2"></span>}
    {children}
  </button>
);
export default Button;