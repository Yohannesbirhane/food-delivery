import React from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Utensils, LogIn, Moon, Sun, Globe } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useLanguage } from '../../context/LanguageContext'
import './Header.css'

export default function Header() {
  const location = useLocation()
  const { isDarkMode, toggleTheme } = useTheme()
  const { language, toggleLanguage, t } = useLanguage()

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname.startsWith('/dashboard');
  if (isAuthPage) return null;

  return (
    <header className="global-header">
      <div className="header-container">
        {/* Left Side: Logo */}
        <Link to="/" className="header-logo">
          <div className="logo-icon-wrapper red-gradient">
            <Utensils className="logo-icon" size={24} />
          </div>
          <span className="logo-text">MyBar</span>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="header-nav">
          <NavLink to="/" end>{t('home')}</NavLink>
          <NavLink to="/about">{t('about')}</NavLink>
          <NavLink to="/stores">{t('stores')}</NavLink>
          <NavLink to="/menu">{t('menu')}</NavLink>
          <NavLink to="/contact">{t('contact')}</NavLink>
        </nav>

        {/* Right Side: Actions */}
        <div className="header-actions">
          <button onClick={toggleLanguage} className="action-btn icon-btn" title="Toggle Language">
            <Globe size={18} />
            <span className="lang-text" style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{language === 'en' ? 'AM' : 'EN'}</span>
          </button>
          
          <button onClick={toggleTheme} className="action-btn icon-btn" title="Toggle Theme">
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/login" className="btn-signin">
            <LogIn size={18} />
            <span>{t('signIn')}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
