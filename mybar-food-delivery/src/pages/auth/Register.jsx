import React, { useState } from 'react';
import { Utensils, Mail, Lock, User, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import './Login.css'; // Reusing the same attractive layout styles!

export default function Register() {
  const { t } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // UI status state (success, error, loading)
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  // Input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear previously set errors when user types again
    if (status.type) {
      setStatus({ type: '', message: '' });
    }
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (formData.password !== formData.confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match!' });
      return;
    }

    setIsLoading(true);

    // Simulate API registration request and success/fail logic
    setTimeout(() => {
      setIsLoading(false);
      
      // Simulate an error if email includes "error" for testing purposes
      if (formData.email.toLowerCase().includes('error')) {
        setStatus({ type: 'error', message: 'Registration failed. Email is already taken or invalid.' });
      } else {
        setStatus({ type: 'success', message: 'Registration successful! Welcome to MyBar Eats!' });
        setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
      }
    }, 1500);
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        {/* Left Side: Form */}
        <div className="auth-left">
          <Link to="/" className="auth-header" style={{ textDecoration: 'none' }}>
            <div className="auth-logo-icon" style={{ backgroundColor: '#ef4444' }}>
              <Utensils size={20} color="#fff" />
            </div>
            <span className="auth-brand">MyBar Eats</span>
          </Link>
          
          <div className="auth-form-container" style={{ marginTop: '2rem' }}>
            <h1 className="auth-title">{t('createAccount')}</h1>
            <p className="auth-subtitle">{t('joinUsSub')}</p>

            {/* Display Success or Error Messages */}
            {status.message && (
              <div style={{
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: status.type === 'success' ? '#def7ec' : '#fde8e8',
                color: status.type === 'success' ? '#03543f' : '#9b1c1c',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                {status.message}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label>{t('fullName')}</label>
                <div className="input-wrapper shadow-sm">
                  <User size={18} className="input-icon" />
                  <input 
                    type="text" 
                    name="fullName" 
                    placeholder={t('namePlaceholder')} 
                    value={formData.fullName} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div className="input-group">
                <label>{t('emailAddress')}</label>
                <div className="input-wrapper shadow-sm">
                  <Mail size={18} className="input-icon" />
                  <input 
                    type="email" 
                    name="email" 
                    placeholder={t('emailPlaceholder')} 
                    value={formData.email} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div className="input-group">
                <label>{t('password')}</label>
                <div className="input-wrapper shadow-sm" style={{ position: 'relative' }}>
                  <Lock size={18} className="input-icon" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    placeholder="Create a password" 
                    value={formData.password} 
                    onChange={handleChange} 
                    required 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '10px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex' }}
                  >
                    {showPassword ? <EyeOff size={18} color="#666" /> : <Eye size={18} color="#666" />}
                  </button>
                </div>
              </div>

              <div className="input-group">
                <label>{t('confirmPassword')}</label>
                <div className="input-wrapper shadow-sm" style={{ position: 'relative' }}>
                  <Lock size={18} className="input-icon" />
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    name="confirmPassword" 
                    placeholder="Confirm password" 
                    value={formData.confirmPassword} 
                    onChange={handleChange} 
                    required 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{ position: 'absolute', right: '10px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex' }}
                  >
                    {showConfirmPassword ? <EyeOff size={18} color="#666" /> : <Eye size={18} color="#666" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-black shadow-md" 
                style={{ backgroundColor: '#ef4444', marginTop: '1rem', opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }}
                disabled={isLoading}
              >
                {isLoading ? 'Creating Account...' : t('signUpBtn')}
              </button>
            </form>

            <div className="divider">
              <span>{t('orRegisterWith')}</span>
            </div>

            <div className="social-logins">
              <button type="button" className="btn-social shadow-sm">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width="20" height="20" />
                Google
              </button>
              <button type="button" className="btn-social shadow-sm">
                <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" width="20" height="20" />
                Facebook
              </button>
            </div>

            <p className="signup-prompt">
              {t('alreadyAccount')} <Link to="/login" className="signup-link" style={{ color: '#ef4444' }}>{t('loginBtn')}</Link>
            </p>
          </div>
        </div>
        
        {/* Right Side: Image */}
        <div className="auth-right">
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop" 
            alt="Delicious burger and fries" 
            className="auth-image"
          />
        </div>
      </div>
    </div>
  );
}
