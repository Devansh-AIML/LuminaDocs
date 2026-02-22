import React from 'react';
const InputField = ({ label, icon, type = 'text', value, onChange, placeholder, required }) => (
  <div className="mb-3">
    <label className="form-label fw-semibold">{label}</label>
    <div className="input-group">
      <span className="input-group-text bg-light border-end-0"><i className={`bi ${icon} text-muted`}></i></span>
      <input type={type} className="form-control border-start-0 bg-light" value={value} onChange={onChange} placeholder={placeholder} required={required} />
    </div>
  </div>
);
export default InputField;