import React from 'react'
import { Info, Target, Award, Clock, HeartHandshake } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './About.css'

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>{t('aboutHeroTitle')}</h1>
          <p>{t('aboutHeroSub')}</p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="about-main">
        <div className="about-container">
          
          <div className="about-grid">
            <div className="about-text">
              <h2><Info className="inline-icon" /> {t('whoWeAre')}</h2>
              <p>{t('whoWeAreDesc1')}</p>
              <p>{t('whoWeAreDesc2')}</p>
            </div>
            <div className="about-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" 
                alt="Our friendly team" 
                className="about-image shadow-md"
              />
            </div>
          </div>

          <div className="about-grid reverse">
            <div className="about-text">
              <h2><Target className="inline-icon" /> {t('ourMission')}</h2>
              <p>{t('missionDesc')}</p>
            </div>
            <div className="about-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop" 
                alt="Chef preparing food" 
                className="about-image shadow-md"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Values/Features Section */}
      <section className="about-features">
        <div className="features-container">
          <h2 className="features-title">{t('whyChooseUs')}</h2>
          <div className="features-grid">
            
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Clock size={32} />
              </div>
              <h3>{t('fastDeliveryFact')}</h3>
              <p>{t('fastDeliveryFactSub')}</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Award size={32} />
              </div>
              <h3>{t('qualityFact')}</h3>
              <p>{t('qualityFactSub')}</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <HeartHandshake size={32} />
              </div>
              <h3>{t('supportFact')}</h3>
              <p>{t('supportFactSub')}</p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
