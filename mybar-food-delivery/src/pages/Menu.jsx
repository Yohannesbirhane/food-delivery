import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Menu.css';

export default function Menu() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Burger', 'Pizza', 'Mexican', 'Asian', 'Dessert', 'Drink'];
  
  // Dummy Food Data
  const foodItems = [
    { id: 1, name: 'Juicy Beef Burger', price: '.99', category: 'Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Cheese Pizza', price: '.00', category: 'Pizza', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Spicy Tacos', price: '.50', category: 'Mexican', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'Sushi Platter', price: '.99', category: 'Asian', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=400&auto=format&fit=crop' },
    { id: 5, name: 'Chicken Burger', price: '.99', category: 'Burger', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400&auto=format&fit=crop' },
    { id: 6, name: 'Chocolate Cake', price: '.00', category: 'Dessert', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=400&auto=format&fit=crop' },
    { id: 7, name: 'Iced Coffee', price: '.50', category: 'Drink', image: 'https://images.unsplash.com/photo-1517701550927-30cfcb64ac45?q=80&w=400&auto=format&fit=crop' },
    { id: 8, name: 'Veggie Pizza', price: '.50', category: 'Pizza', image: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?q=80&w=400&auto=format&fit=crop' },
  ];

  const filteredItems = activeCategory === 'All' 
    ? foodItems 
    : foodItems.filter(item => item.category === activeCategory);

  return (
    <div className="menu-page">
      {/* Menu Header Area */}
      <section className="menu-header">
        <div className="menu-header-content">
          <h1>{t('menuHeroTitle')}</h1>
          <p>{t('menuHeroSub')}</p>
        </div>
      </section>

      {/* Main Menu Area */}
      <section className="menu-main">
        <div className="menu-container">
          
          {/* Categories Filter */}
          <div className="menu-filters">
            {categories.map(category => (
              <button 
                key={category} 
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {t(category.toLowerCase())}
              </button>
            ))}
          </div>

          {/* Food Items Grid */}
          <div className="menu-grid">
            {filteredItems.map(item => (
              <div className="menu-item-card shadow-sm" key={item.id}>
                <div className="menu-item-img-wrapper">
                  <img src={item.image} alt={item.name} className="menu-item-img"/>
                </div>
                <div className="menu-item-info">
                  <h3 className="menu-item-name">{item.name}</h3>
                  <span className="menu-item-category">{t(item.category.toLowerCase())}</span>
                  <div className="menu-item-bottom">
                    <span className="menu-item-price">{item.price}</span>
                    <button className="btn-add-cart">+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}

