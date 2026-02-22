import React from 'react';
import useAuth from '../../hooks/useAuth';
const Navbar = () => {
  const { logoutUser } = useAuth();
  return (
    <nav className="navbar navbar-light bg-white border-bottom px-4 shadow-sm z-index-1">
      <span className="navbar-brand mb-0 h4 fw-bold text-primary"><i className="bi bi-hexagon-fill me-2 fs-3"></i>IntelliDocs</span>
      <button className="btn btn-outline-danger btn-sm fw-bold rounded-pill px-3" onClick={logoutUser}><i className="bi bi-box-arrow-right me-1"></i> Logout</button>
    </nav>
  );
};
export default Navbar;