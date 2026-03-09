import React from 'react'
import { Utensils, Mail, Lock } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import './Login.css'

export default function Login() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate a successful login and redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        {/* Left Side: Form */}
        <div className="auth-left">
          <Link to="/" className="auth-header" style={{ textDecoration: 'none' }}>
            <div className="auth-logo-icon">
              <Utensils size={20} color="#fff" />
            </div>
            <span className="auth-brand">MyBar Eats</span>
          </Link>

          <div className="auth-form-container">
            <h1 className="auth-title">{t('welcomeBack')}</h1>
            <p className="auth-subtitle">{t('signInDetails')}</p>

            <form className="auth-form">
              <div className="input-group">
                <label>{t('usernameEmail')}</label>
                <div className="input-wrapper shadow-sm">
                  <Mail size={18} className="input-icon" />
                  <input type="text" placeholder={t('emailPlaceholder')} />
                </div>
              </div>

              <div className="input-group">
                <label>{t('password')}</label>
                <div className="input-wrapper shadow-sm">
                  <Lock size={18} className="input-icon" />
                  <input type="password" placeholder="••••••••" />
                </div>
              </div>

              <div className="form-actions">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>{t('rememberMe')}</span>
                </label>
                <a href="#" className="forgot-pwd">{t('forgotPassword')}</a>
              </div>

              <button type="button" onClick={handleLogin} className="btn-black shadow-md">{t('loginBtn')}</button>
            </form>

            <div className="divider">
              <span>{t('orLoginWith')}</span>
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
              {t('noAccount')} <Link to="/register" className="signup-link">{t('signUpLink')}</Link>
            </p>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="auth-right">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
            alt="Delicious food spread"
            className="auth-image"
          />
        </div>
      </div>
    </div>
  )
}
