import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  ShoppingBag, 
  MapPin, 
  LogOut, 
  Search, 
  Bell, 
  Menu
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, clear auth tokens here
    navigate('/login');
  };

  return (
    <div className="dashboard-layout">
      {/* Top Header */}
      <header className="dashboard-header">
        <div className="dashboard-logo">
          <Link to="/" className="dashboard-logo">
            <span className="text-red">MyBar</span> Delivery
          </Link>
        </div>

        <div className="dashboard-search">
          <Search size={18} color="#64748b" />
          <input type="text" placeholder="Search orders, food, etc..." />
        </div>

        <div className="dashboard-header-right">
          <button className="header-icon-btn">
            <Bell size={22} />
            <span className="notification-badge">3</span>
          </button>
          
          <div className="user-profile-container" style={{ position: 'relative' }}>
            <div 
              className="user-profile-menu" 
              onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            >
              <div className="user-info">
                <span className="user-name">John Doe</span>
                <span className="user-role">Customer</span>
              </div>
              <div className="user-avatar">
                JD
              </div>
            </div>

            {isProfileDropdownOpen && (
              <div className="profile-dropdown-menu">
                <button 
                  className="dropdown-item" 
                  onClick={() => {
                    setActiveTab('profile');
                    setIsProfileDropdownOpen(false);
                  }}
                >
                  <User size={16} />
                  Settings
                </button>
                <button 
                  className="dropdown-item text-red" 
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Body Layout */}
      <div className="dashboard-body">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <nav className="sidebar-nav">
            <button 
              className={`sidebar-link ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={20} />
              My Profile
            </button>
            <button 
              className={`sidebar-link ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <ShoppingBag size={20} />
              Order History
            </button>
            <button 
              className={`sidebar-link ${activeTab === 'track' ? 'active' : ''}`}
              onClick={() => setActiveTab('track')}
            >
              <MapPin size={20} />
              Track Delivery
            </button>
            
            
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="dashboard-main">
          {activeTab === 'profile' && (
            <div className="dashboard-content-card">
              <h2>My Profile</h2>
              <p>Manage your personal information and preferences.</p>
              
              <form>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" defaultValue="John Doe" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" defaultValue="john.doe@example.com" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" defaultValue="+1 234 567 8900" />
                </div>
                <div className="form-group">
                  <label>Default Delivery Address</label>
                  <input type="text" defaultValue="123 Main St, Springfield, IL 62701" />
                </div>
                <button type="button" className="btn-primary">Update Profile</button>
              </form>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="dashboard-content-card">
              <h2>Order History</h2>
              <p>View your past orders and their status.</p>
              
              <div className="orders-list">
                <div className="order-item">
                  <div>
                    <h4>Order #8493</h4>
                    <span className="text-secondary">2x Burger, 1x Coke</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="order-status status-delivered">Delivered</div>
                    <span className="text-secondary">$24.00</span>
                  </div>
                </div>
                <div className="order-item">
                  <div>
                    <h4>Order #8452</h4>
                    <span className="text-secondary">1x Pizza, 2x Garlic Bread</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="order-status status-delivered">Delivered</div>
                    <span className="text-secondary">$32.50</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'track' && (
            <div className="dashboard-content-card">
              <h2>Track Delivery</h2>
              <p>Real-time updates on your current order.</p>
              
              <div className="tracking-info">
                <div className="order-item">
                  <div>
                    <h4>Order #8501</h4>
                    <span className="text-secondary">1x Salad, 1x Water</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="order-status status-transit">In Transit</div>
                    <span className="text-secondary">$15.00</span>
                  </div>
                </div>
                <div className="tracking-timeline" style={{ marginTop: '2rem' }}>
                  <p><strong>12:30 PM</strong> - Order Confirmed</p>
                  <p><strong>12:45 PM</strong> - Preparing Food</p>
                  <p style={{ color: 'var(--primary-red)' }}><strong>01:10 PM</strong> - Out for Delivery (Arriving in 15 mins)</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;



