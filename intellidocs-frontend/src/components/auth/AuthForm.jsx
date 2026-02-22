import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { login, signup } from '../../services/authService';
import { handleError } from '../../utils/errorHandler';
import InputField from '../common/InputField';
import Button from '../common/Button';

const AuthForm = ({ isLoginMode }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLoginMode) {
        const res = await login({ email, password });
        loginUser(res.data.token);
      } else {
        await signup({ email, password });
        navigate('/login');
      }
    } catch (err) {
      setError(handleError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100 bg-white d-flex justify-content-center align-items-center">
      <div className="card border-0 shadow-lg p-4" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-file-earmark-text-fill text-primary" style={{ fontSize: '3rem' }}></i>
          <h2 className="mt-2 fw-bold text-dark">{isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>
        </div>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit}>
          <InputField label="Email" icon="bi-envelope" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <InputField label="Password" icon="bi-lock" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button type="submit" loading={loading} className="btn-primary w-100 fw-bold py-2 mb-3">
            {isLoginMode ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>
        <div className="text-center">
          <p className="text-muted mb-0">
            {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            <a href={isLoginMode ? "/signup" : "/login"} className="text-decoration-none fw-semibold">{isLoginMode ? 'Sign up' : 'Log in'}</a>
          </p>
        </div>
      </div>
    </div>
  );
};
export default AuthForm;