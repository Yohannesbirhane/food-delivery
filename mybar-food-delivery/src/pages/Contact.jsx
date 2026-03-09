import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Contact.css';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>{t('contactHeroTitle')}</h1>
          <p>{t('contactHeroSub')}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="contact-main">
        <div className="contact-container">
          {/* Info Cards (Left) */}
          <div className="contact-info">
            <h2>{t('reachOut')}</h2>
            <p className="contact-subtitle">
              {t('reachOutSub')}
            </p>

            <div className="info-item">
              <div className="icon-wrapper"><MapPin size={24} /></div>
              <div>
                <h3>{t('ourHq')}</h3>
                <p>123 Delivery Street, Food City, FC 12345</p>
              </div>
            </div>

            <div className="info-item">
              <div className="icon-wrapper"><Phone size={24} /></div>
              <div>
                <h3>{t('phoneNumber')}</h3>
                <p>+1 (234) 567-890</p>
                <p>+1 (098) 765-432</p>
              </div>
            </div>

            <div className="info-item">
              <div className="icon-wrapper"><Mail size={24} /></div>
              <div>
                <h3>{t('emailAddressLabel')}</h3>
                <p>support@mybar.com</p>
                <p>partners@mybar.com</p>
              </div>
            </div>

            <div className="info-item">
              <div className="icon-wrapper"><Clock size={24} /></div>
              <div>
                <h3>{t('workingHours')}</h3>
                <p>{t('monFri')}</p>
                <p>{t('satSun')}</p>
              </div>
            </div>
          </div>

          {/* Contact Form (Right) */}
          <div className="contact-form-wrapper">
            <div className="form-header">
              <MessageSquare className="form-icon" size={28} />
              <h2>{t('sendMessage')}</h2>
            </div>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">{t('fullName')}</label>
                <input type="text" id="name" placeholder={t('namePlaceholder')} required />
              </div>
              <div className="form-group">
                <label htmlFor="email">{t('emailAddressLabel')}</label>
                <input type="email" id="email" placeholder={t('emailPlaceholder')} required />
              </div>
              <div className="form-group">
                <label htmlFor="subject">{t('subject')}</label>
                <input type="text" id="subject" placeholder={t('howCanWeHelp')} required />
              </div>
              <div className="form-group">
                <label htmlFor="message">{t('messageLabel')}</label>
                <textarea id="message" rows="5" placeholder={t('typeMessage')} required></textarea>
              </div>
              <button type="submit" className="btn-submit">
                <Send size={18} /> {t('sendMsgBtn')}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
