import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Truck, ArrowLeft, Info, MapPin } from 'lucide-react';
import './StoreDetails.css';

export default function StoreDetails() {
  const { id } = useParams();

  // In a real app, you would fetch the store features based on the ID.
  // Using dummy data for demonstration.
  const store = {
    id: id || 1,
    name: 'Burger King',
    category: 'Fast Food',
    coverUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop',
    logoUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=150&auto=format&fit=crop',
    rating: '4.5',
    reviews: '500+',
    deliveryTime: '20-30 min',
    deliveryFee: 'Free',
    tags: ['Burgers', 'American', 'Fast Food'],
    isOpen: true,
    address: '123 Main Street, Cityville',
    specialOffer: 'Get 20% off on all Burgers today!',
    menuCategories: [
      {
        name: 'Popular Items',
        items: [
          { id: 1, name: 'Whopper Meal', price: '$8.99', description: 'Classic flame-grilled beef burger meal.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=200&auto=format&fit=crop' },
          { id: 2, name: 'Texas Strips', price: '$5.50', description: 'Crispy fried chicken strips with dip.', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=200&auto=format&fit=crop' }
        ]
      },
      {
        name: 'Beverages',
        items: [
          { id: 3, name: 'Coke', price: '$1.99', description: 'Chilled refreshing cola.', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=200&auto=format&fit=crop' },
          { id: 4, name: 'Iced Coffee', price: '$2.50', description: 'Cold brewed coffee.', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=200&auto=format&fit=crop' }
        ]
      }
    ]
  };

  return (
    <div className="store-details-page">
      {/* Store Banner */}
      <div className="store-banner">
        <img src={store.coverUrl} alt={store.name} className="store-banner-img" />
        <div className="banner-overlay"></div>
        <Link to="/stores" className="btn-back">
          <ArrowLeft size={20} /> Back to Stores
        </Link>
      </div>

      <div className="store-header-info">
        <div className="store-info-container">
          <img src={store.logoUrl} alt={`${store.name} logo`} className="store-profile-logo" />
          
          <div className="store-main-details">
            <div className="title-row">
              <h1>{store.name}</h1>
              {store.isOpen ? <span className="status-badge open">Open Now</span> : <span className="status-badge closed">Closed</span>}
            </div>
            
            <p className="store-tags-text">{store.tags.join(' • ')}</p>
            
            <div className="store-metrics">
              <span className="metric"><Star size={16} fill="currentColor" className="text-yellow" /> {store.rating} ({store.reviews} ratings)</span>
              <span className="metric"><Clock size={16} /> {store.deliveryTime}</span>
              <span className="metric"><Truck size={16} /> {store.deliveryFee}</span>
              <span className="metric"><MapPin size={16} /> {store.address}</span>
            </div>
          </div>
        </div>

        {store.specialOffer && (
          <div className="special-offer-banner">
            <Info size={20} /> {store.specialOffer}
          </div>
        )}
      </div>

      {/* Menu Section */}
      <div className="store-menu-section">
        {store.menuCategories.map((category, index) => (
          <div key={index} className="menu-category">
            <h2 className="category-title">{category.name}</h2>
            <div className="menu-items-grid">
              {category.items.map(item => (
                <div key={item.id} className="menu-item-card">
                  <div className="item-info">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-price">{item.price}</p>
                    <p className="item-desc">{item.description}</p>
                  </div>
                  <div className="item-action">
                    <img src={item.image} alt={item.name} className="item-img" />
                    <button className="btn-add-item">+</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}