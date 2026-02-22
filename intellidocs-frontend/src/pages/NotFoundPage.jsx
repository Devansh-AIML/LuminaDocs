import React from 'react';
import { Link } from 'react-router-dom';
const NotFoundPage = () => (
  <div className="vh-100 d-flex flex-column justify-content-center align-items-center bg-white">
    <h1 className="display-1 fw-bold text-primary">404</h1>
    <p className="fs-4 text-dark">Page Not Found</p>
    <Link to="/" className="btn btn-primary mt-3"><i className="bi bi-house me-2"></i>Go Home</Link>
  </div>
);
export default NotFoundPage;