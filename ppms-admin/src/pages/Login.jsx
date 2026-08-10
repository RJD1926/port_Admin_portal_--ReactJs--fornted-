import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button/Button';
import './Login.scss';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [activeRole, setActiveRole] = useState('Admin'); // 'Admin', 'Client', 'Guard'

  const roles = [
    { id: 'Admin', label: 'Admin' },
    { id: 'Client', label: 'Client' }, // Replaced Visitor with Client as per rules
    { id: 'Guard', label: 'Guard' }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate authentication
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-split image-section">
        <motion.div 
          className="brand-intro"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>PortPass</h1>
          <p>Enterprise Access Management</p>
        </motion.div>
      </div>

      <div className="login-split form-section">
        <motion.div 
          className="login-glass-card"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2>Login</h2>
          <p className="subtitle">Enter credentials to access portal</p>
          
          <div className="role-toggle">
            {roles.map((role) => (
              <button 
                key={role.id}
                type="button"
                className={`role-btn ${activeRole === role.id ? 'active' : ''}`}
                onClick={() => setActiveRole(role.id)}
              >
                {role.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Username / Email</label>
              <input 
                type="text" 
                placeholder="admin@portpass.com" 
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                required
              />
            </div>
            
            <div className="input-group">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>

            <Button type="submit" variant="primary" className="login-btn">
              Login
            </Button>
            
            <div className="form-footer">
              <a href="#forgot" onClick={(e) => e.preventDefault()} className="forgot-password">Forgot password?</a>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
