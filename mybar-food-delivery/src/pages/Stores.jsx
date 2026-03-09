import React, { useState } from 'react';
import { Search, MapPin, Star, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Stores.css';

export default function Stores() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Dummy Store Data
  const stores = [
    {
      id: 1,
      name: "Burger King",
      rating: 4.8,
      time: "20-30 min",
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800&auto=format&fit=crop",
      logo: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Pizza Hut",
      rating: 4.5,
      time: "30-40 min",
      category: "Pizza",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop",
      logo: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Taco Bell",
      rating: 4.2,
      time: "15-25 min",
      category: "Mexican",
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
      logo: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Sushi Master",
      rating: 4.9,
      time: "40-50 min",
      category: "Asian",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
      logo: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: 5,
      name: "Sweet Tooth",
      rating: 4.7,
      time: "15-20 min",
      category: "Dessert",
      image: "https://images.unsplash.com/photo-1551024506-0cb9a4740704?q=80&w=800&auto=format&fit=crop",
      logo: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: 6,
      name: "Green Bowl",
      rating: 4.6,
      time: "25-35 min",
      category: "Healthy",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
      logo: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=150&auto=format&fit=crop"
    }
  ];

  const categories = ['All', 'Fast Food', 'Pizza', 'Mexican', 'Asian', 'Dessert', 'Healthy'];

  // Filter Logic
  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          store.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || store.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="stores-page">
      {/* Hero Section */}
      <section className="stores-hero">
        <div className="stores-hero-content">
          <h1>{t('storesHeroTitle')}</h1>
          <p>{t('storesHeroSub')}</p>
          
          <div className="search-wrapper">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder={t('searchStoresPlaceholder')} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="stores-main">
        <div className="stores-container">
          
          {/* Categories Sidebar/Top */}
          <div className="store-categories">
            <h3>{t('categories')}</h3>
            <div className="category-list">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat} 
                </button>
              ))}
            </div>
          </div>

          {/* Stores Grid */}
          <div className="stores-grid-container">
            {filteredStores.length === 0 ? (
              <div className="no-results">
                <h3>{t('noStoresFound')}</h3>
                <p>{t('tryAdjustingFilter')}</p>
                <button className="btn-reset" onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="stores-grid">
                {filteredStores.map(store => (
                  <Link to={`/store/${store.id}`} key={store.id} className="store-card" style={{ textDecoration: 'none' }}>
                    <div className="store-banner">
                      <img src={store.image} alt={store.name} className="store-banner-img" />
                      <div className="store-time-badge">
                        <Clock size={14} /> {store.time}
                      </div>
                    </div>
                    
                    <div className="store-info">
                      <div className="store-logo-wrapper">
                        <img src={store.logo} alt={`${store.name} logo`} className="store-logo" />
                      </div>
                      
                      <div className="store-details">
                        <h3 className="store-name">{store.name}</h3>
                        <p className="store-category">{store.category}</p>
                        
                        <div className="store-meta">
                          <div className="store-rating">
                            <Star size={16} fill="#fbbf24" color="#fbbf24" />
                            <span>{store.rating}</span>
                          </div>
                          <div className="store-action">
                            <ChevronRight size={20} color="#ef4444" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}

