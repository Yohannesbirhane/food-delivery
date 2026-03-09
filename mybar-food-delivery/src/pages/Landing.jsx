import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  ArrowRight,
  TrendingUp,
  MapPin,
  Clock,
  ThumbsUp
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './Landing.css'

export default function Landing() {
  const { t } = useLanguage();

  const featuredFoods = [
    {
      id: 1,
      name: 'Juicy Beef Burger',
      price: '.99',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
      category: 'Fast Food'
    },
    {
      id: 2,
      name: 'Pepperoni Pizza',
      price: '.50',
      image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=600&auto=format&fit=crop',
      category: 'Italian'
    },
    {
      id: 3,
      name: 'Mexican Taco',
      price: '.99',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600&auto=format&fit=crop',
      category: 'Mexican'
    },
    {
      id: 4,
      name: 'Spicy Laksa Bowl',
      price: '.99',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=600&auto=format&fit=crop',
      category: 'Asian'
    }
  ]

  return (
    <div className="landing-page modern-red-theme">
      {/* Modern Static Hero Section */}
      <section className="mybar-hero" id="home">
        {/* Animated Background Blobs */}
        <div className="hero-bg-animated">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>

        <div className="hero-centric-container relative z-20" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%', margin: '0 auto', gap: '2rem', paddingBottom: '4rem' }}>
          {/* Centered Top Content */}
          <div className="hero-centric-text" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '800px', marginTop: '2rem' }}>
            <div className="badge-modern glass-badge-light">
              <span className="badge-icon">??</span> {t('fastestDelivery')}
            </div>
            
            <h1 className="hero-modern-title dark-text" style={{ lineHeight: '1.2', textAlign: 'center', fontSize: 'clamp(3rem, 5vw, 4.5rem)', margin: '1rem 0' }}>
              Experience the True <br />
              <span className="text-red-highlight">Taste of Joy</span>
            </h1>
            
            <p className="hero-modern-subtitle dark-subtext" style={{ marginBottom: '2.5rem', maxWidth: '750px', textAlign: 'center', fontSize: '1.2rem', color: '#4b5563' }}>
              {t('heroSubtitle')}
            </p>
            
            <div className="hero-modern-actions" style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem', width: '100%' }}>
              <Link to="/login" className="btn-modern-primary hover-glow">
                <ShoppingBag size={20} /> {t('orderNow')}
              </Link>
            </div>
            
            <div className="hero-stats-left glass-stats-light" style={{ display: 'inline-flex', justifyContent: 'center', flexWrap: 'wrap' }}>
              <div className="stat-pill-inline" style={{ paddingRight: '1.5rem', borderRight: '1px solid rgba(0,0,0,0.1)' }}>
                <div className="stat-icon-wrapper light-icon-wrap">
                  <TrendingUp size={24} color="#ef4444" />
                </div>
                <div className="stat-text" style={{ textAlign: 'left' }}>
                  <span className="stat-value dark-stat" style={{ display: 'block' }}>10{t('kOrders')}</span>
                </div>
              </div>
              <div className="stat-pill-inline" style={{ paddingLeft: '1.5rem' }}>
                <Link to="/stores" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="stat-icon-wrapper light-icon-wrap">
                    <MapPin size={24} color="#ef4444" />
                  </div>
                  <div className="stat-text" style={{ textAlign: 'left' }}>
                    <span className="stat-value dark-stat" style={{ display: 'block' }}>5{t('kStores')}</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Gorgeous Food Presentation Centered */}
          <div className="hero-visual-centric z-10" style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
             <div className="food-composition-wrapper" style={{ position: 'relative', width: '100%', maxWidth: '800px', height: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
               {/* Main highlight image */}
               <img 
                 src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop" 
                 alt="Delicious Burger" 
                 className="composition-main-img animate-float-slow"
                 style={{ width: '90%', maxWidth: '650px', height: 'auto', objectFit: 'cover', display: 'block' }}
               />
               {/* Secondary image overlapping */}
               <img 
                 src="https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=600&auto=format&fit=crop" 
                 alt="Fresh Pizza" 
                 className="composition-sub-img animate-float-fast"
                 style={{ position: 'absolute', bottom: '-2%', left: '0%', width: '200px', height: '200px' }}
               />
               <div className="floating-price-tag glass-badge-light animate-bounce-subtle" style={{ position: 'absolute', top: '5%', right: '0%' }}>
                 <span className="price-tag-value">Free Delivery</span>
               </div>
               
               {/* Beautiful textual circle */}
               <div className="rotating-badge modern-dark-badge" style={{ position: 'absolute', bottom: '5%', right: '-2%', width: '120px', height: '120px' }}>
                 <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', animation: 'spinText 10s linear infinite' }}>
                   <path id="circlePathRed" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="transparent" />
                   <text>
                     <textPath href="#circlePathRed" startOffset="0%" fill="#111827" fontSize="11" fontWeight="bold">
                       ? FAST DELICIOUS MYBAR EATS ? OUTSTANDING
                     </textPath>
                   </text>
                 </svg>
                 <div className="badge-center-icon" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '1.5rem', background: 'transparent', width: 'auto', height: 'auto' }}>??</div>
               </div>
             </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator dark-scroll" style={{ bottom: '20px' }}>
          <div className="mouse dark-mouse"></div>
          <span className="scroll-text dark-scroll-text">Scroll Down</span>
        </div>
      </section>

      {/* Featured Food / Menu Section */}
      <section className="featured-section" id="menu">
        <div className="section-heading">
          <h2>{t('popularMenu')}</h2>
          <p>{t('popularMenuSub')}</p>
        </div>
        <div className="food-grid">
          {featuredFoods.map((food) => (
            <div className="food-card" key={food.id}>
              <div className="food-image-wrapper">
                <img src={food.image} alt={food.name} className="food-img" />
              </div>
              <div className="food-card-body">
                <span className="food-category">{food.category}</span>
                <h3 className="food-name">{food.name}</h3>
                <div className="food-bottom">
                  <span className="food-price">{food.price}</span>
                  <Link to="/login" className="add-btn"><ArrowRight size={20} /></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Service Section */}
      <section className="service-section" id="about-us">
        <div className="service-visual">
          <img
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1500&auto=format&fit=crop"
            alt="Best service representation"
            className="service-img shadow-lg"
          />
        </div>
        <div className="service-content">
          <h2>{t('bestService')}</h2>
          <p>{t('bestServiceSub')}</p>
          <ul className="service-list">
            <li>
              <div className="service-icon"><Clock size={24} /></div>
              <div>
                <h4>{t('fastDeliveryTitle')}</h4>
                <p>{t('fastDeliveryDesc')}</p>
              </div>
            </li>
            <li>
              <div className="service-icon"><ThumbsUp size={24} /></div>
              <div>
                <h4>{t('bestQualityTitle')}</h4>
                <p>{t('bestQualityDesc')}</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promo-banner" id="stores">
        <div className="promo-card">
          <h2>{t('promoTitle')}</h2>
          <p>{t('promoSub')}</p>
          <form className="address-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder={t('enterAddress')}
              className="address-input" 
            />
            <button type="submit" className="btn-modern-primary promo-btn">
              {t('submit')}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}


