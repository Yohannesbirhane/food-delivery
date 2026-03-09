import React from 'react'
import {
  ShoppingBag,
  ChevronRight,
  LayoutDashboard,
  Bike,
  Search,
  Utensils,
  CheckCircle,
  Smartphone,
  MapPin,
  Clock
} from 'lucide-react'
import './App.css'

function App() {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <header className="navbar">
        <div className="logo">
          <div className="logo-icon-wrapper">
            <Utensils className="logo-icon" size={24} />
          </div>
          <span className="logo-text">MyBar Eats</span>
        </div>
        <nav className="nav-links">
          <a href="#customer">Order Food</a>
          <a href="#admin">Admin</a>
          <a href="#rider">Rider</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="badge">
            <span className="badge-dot"></span>
            Now delivering your bar favorites
          </div>
          <h1>
            Delicious Drinks & Food, <br />
            <span className="highlight-text">Delivered to You</span>
          </h1>
          <p className="hero-description">
            Experience the best meals and drinks from our bar, directly at your doorstep. Order online, track in real-time, and enjoy.
          </p>
          <div className="cta-group">
            <button className="btn btn-primary" onClick={() => window.location.href='#customer'}>
              <ShoppingBag size={20} /> Browse Menu
            </button>
            <button className="btn btn-secondary">
              How it works
            </button>
          </div>

          <div className="stats-row">
            <div className="stat-item">
              <Clock className="stat-icon" size={20} />
              <span>Fast Delivery</span>
            </div>
            <div className="stat-item">
              <MapPin className="stat-icon" size={20} />
              <span>Live Tracking</span>
            </div>
          </div>
        </div>

        {/* Decorative Hero Visuals */}
        <div className="hero-visual">
          <div className="visual-circle main-circle"></div>
          <div className="visual-circle small-circle top-right"></div>
          <div className="visual-circle small-circle bottom-left"></div>
          
          <div className="floating-card fc-1">
            <div className="fc-icon"><Search size={20} color="#ff6b6b" /></div>
            <div className="fc-text">
              <h4>Find Food</h4>
              <p>Explore the menu</p>
            </div>
          </div>
          <div className="floating-card fc-2">
            <div className="fc-icon"><Utensils size={20} color="#4ecdc4" /></div>
            <div className="fc-text">
              <h4>Fresh & Hot</h4>
              <p>Prepared with care</p>
            </div>
          </div>
          <div className="floating-card fc-3">
            <div className="fc-icon"><Bike size={20} color="#ffcc00" /></div>
            <div className="fc-text">
              <h4>On the Way</h4>
              <p>Rider arriving soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Access Portals */}
      <section className="portals-section">
        <div className="section-header text-center">
          <h2 className="section-title">System Portals</h2>
          <p className="section-subtitle">Select your role to enter the platform and start using the system.</p>
        </div>

        <div className="portal-grid">
          {/* Customer Portal */}
          <div className="portal-card" id="customer">
            <div className="portal-card-header bg-gradient-orange">
              <Smartphone size={32} color="#fff" />
            </div>
            <div className="portal-card-body">
              <h3>Customer App</h3>
              <p>Browse the menu, place orders, and track deliveries to your location.</p>
              <ul className="feature-list">
                <li><CheckCircle size={16} className="text-orange" /> Search food & view menu</li>
                <li><CheckCircle size={16} className="text-orange" /> Add to cart & checkout</li>
                <li><CheckCircle size={16} className="text-orange" /> Track order history</li>
              </ul>
              <button className="btn btn-outline w-full mt-auto">
                Open Customer App <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Admin Portal */}
          <div className="portal-card" id="admin">
            <div className="portal-card-header bg-gradient-purple">
              <LayoutDashboard size={32} color="#fff" />
            </div>
            <div className="portal-card-body">
              <h3>Restaurant Admin</h3>
              <p>Manage food items, configure prices, and handle incoming orders.</p>
              <ul className="feature-list">
                <li><CheckCircle size={16} className="text-purple" /> Manage food items & prices</li>
                <li><CheckCircle size={16} className="text-purple" /> Accept or reject orders</li>
                <li><CheckCircle size={16} className="text-purple" /> Update order statuses</li>
              </ul>
              <button className="btn btn-outline w-full mt-auto text-purple-border">
                Open Admin Dashboard <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Delivery Portal */}
          <div className="portal-card" id="rider">
            <div className="portal-card-header bg-gradient-blue">
              <Bike size={32} color="#fff" />
            </div>
            <div className="portal-card-body">
              <h3>Delivery Rider</h3>
              <p>View assigned deliveries and update transit status in real-time.</p>
              <ul className="feature-list">
                <li><CheckCircle size={16} className="text-blue" /> See assigned orders</li>
                <li><CheckCircle size={16} className="text-blue" /> View delivery addresses</li>
                <li><CheckCircle size={16} className="text-blue" /> Update delivery status</li>
              </ul>
              <button className="btn btn-outline w-full mt-auto text-blue-border">
                Open Rider Panel <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Timeline Section */}
      <section className="workflow-section">
        <div className="section-header text-center">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">A seamless process from the bar to your doorstep</p>
        </div>
        
        <div className="timeline-container">
          <div className="timeline-track"></div>
          
          <div className="timeline-steps">
            <div className="timeline-step">
              <div className="step-circle">1</div>
              <div className="step-content">
                <h4>View Menu</h4>
                <p>Customer explores food</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-circle">2</div>
              <div className="step-content">
                <h4>Add to Cart</h4>
                <p>Customer selects items</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-circle">3</div>
              <div className="step-content">
                <h4>Checkout</h4>
                <p>Order is placed securely</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-circle">4</div>
              <div className="step-content">
                <h4>Kitchen Preps</h4>
                <p>Admin accepts order</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-circle">5</div>
              <div className="step-content">
                <h4>Delivered</h4>
                <p>Rider brings the food</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="logo">
            <Utensils className="logo-icon text-white" size={24} />
            <span className="logo-text text-white">MyBar Eats</span>
          </div>
          <p className="text-white opacity-80 mt-2">The complete food delivery system for your bar.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
