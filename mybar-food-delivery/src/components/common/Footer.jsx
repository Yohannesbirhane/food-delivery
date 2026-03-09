import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();
  const location = useLocation();
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const isAuthOrDashboard = location.pathname === '/login' || location.pathname === '/register' || location.pathname.startsWith('/dashboard');
  if (isAuthOrDashboard) return null;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if(email) {
      alert(t('subscribeSuccess') || 'Subscribed successfully!');
      setEmail('');
    }
  };

  return (
    <footer className="global-footer">
      <div className="footer-container">
        
        {/* Brand Column */}
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo">
            <div className="logo-icon-wrapper">
              <span className="logo-icon-dot"></span>
            </div>
            <h2 className="logo-text">My<span className="text-red">Bar</span></h2>
          </Link>
          <p className="footer-desc">
            {t('footerAboutText') || 'Your ultimate destination for food delivery and best experiences. Order fresh, fast, and secure.'}
          </p>
          <div className="footer-socials">
             <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
             <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
             <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
             <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="footer-links-col">
          <h4>{t('quickLinks') || 'Quick Links'}</h4>
          <ul>
            <li><Link to="/">{t('home') || 'Home'}</Link></li>
            <li><Link to="/menu">{t('menu') || 'Menu'}</Link></li>
            <li><Link to="/stores">{t('stores') || 'Stores'}</Link></li>
            <li><Link to="/about">{t('about') || 'About Us'}</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="footer-links-col">
          <h4>{t('legal') || 'Legal'}</h4>
          <ul>
            <li><Link to="/terms">{t('termsConditions') || 'Terms & Conditions'}</Link></li>
            <li><Link to="/privacy">{t('privacyPolicy') || 'Privacy Policy'}</Link></li>
            <li><Link to="/faq">{t('faq') || 'FAQ'}</Link></li>
            <li><Link to="/contact">{t('contact') || 'Contact Us'}</Link></li>
          </ul>
        </div>

        {/* Contact & Newsletter Column */}
        <div className="footer-contact-col">
          <h4>{t('contactUs') || 'Contact Us'}</h4>
          <ul className="contact-details">
            <li><MapPin size={18} /> <span>{t('footerAddress') || '123 Food Street, Addis Ababa'}</span></li>
            <li><Phone size={18} /> <span>{t('footerPhone') || '+251 911 234 567'}</span></li>
            <li><Mail size={18} /> <span>{t('footerEmail') || 'hello@mybar.com'}</span></li>
          </ul>
          
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="newsletter-input-group">
              <input 
                type="email" 
                placeholder={t('newsletterPlaceholder') || 'Enter your email...'} 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe">
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          &copy; {currentYear} MyBar Food Delivery. {t('copyrightText') || 'All rights reserved.'}
        </p>
      </div>
    </footer>
  );
}
