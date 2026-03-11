import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import './AdminDashboard.css';

// Mock components for different admin sections
const AdminOverview = () => (
  <div className="admin-section">
    <h2>System Overview</h2>
    <div className="stats-grid">
      <div className="stat-card">
        <h3>Total Users</h3>
        <p className="stat-number">1,245</p>
      </div>
      <div className="stat-card">
        <h3>Active Stores</h3>
        <p className="stat-number">42</p>
      </div>
      <div className="stat-card">
        <h3>Total Orders</h3>
        <p className="stat-number">8,930</p>
      </div>
      <div className="stat-card">
        <h3>Revenue</h3>
        <p className="stat-number">$45,200</p>
      </div>
    </div>
  </div>
);

const AdminUsers = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Customer', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@store.com', role: 'Store Owner', status: 'Active' },
    { id: 3, name: 'Bob Wilson', email: 'bob@delivery.com', role: 'Delivery', status: 'Inactive' },
    { id: 4, name: 'Admin User', email: 'admin@system.com', role: 'Admin', status: 'Active' },
  ]);

  return (
    <div className="admin-section">
      <div className="section-header">
        <h2>User Management</h2>
        <button className="btn-primary">Add User</button>
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>#{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td><span className={`role-badge ${user.role.toLowerCase().replace(' ', '-')}`}>{user.role}</span></td>
              <td><span className={`status-badge ${user.status.toLowerCase()}`}>{user.status}</span></td>
              <td>
                <button className="action-btn edit">Edit</button>
                <button className="action-btn delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const AdminStores = () => {
    const [stores, setStores] = useState([
      { id: 101, name: 'Burger King', owner: 'Jane Smith', status: 'Approved', totalOrders: 1450 },
      { id: 102, name: 'Pizza Express', owner: 'Mike Johnson', status: 'Pending', totalOrders: 0 },
    ]);
  
    return (
      <div className="admin-section">
        <div className="section-header">
          <h2>Store Management</h2>
          <button className="btn-primary">Add Store</button>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Store Name</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Orders</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stores.map(store => (
              <tr key={store.id}>
                <td>#{store.id}</td>
                <td>{store.name}</td>
                <td>{store.owner}</td>
                <td><span className={`status-badge ${store.status.toLowerCase()}`}>{store.status}</span></td>
                <td>{store.totalOrders}</td>
                <td>
                  <button className="action-btn view">View</button>
                  {store.status === 'Pending' && <button className="action-btn edit">Approve</button>}
                  <button className="action-btn delete">Suspend</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
  

const AdminOrders = () => {
  return (
    <div className="admin-section">
      <h2>Global Order Management</h2>
      <p>View and manage all system orders here. Currently under construction.</p>
    </div>
  );
};

// Main Layout Component
const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // Implement actual logout logic here
    navigate('/login');
  };

  return (
    <div className="admin-dashboard-wrapper">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>Admin Panel</h2>
        </div>
        <nav className="admin-nav">
          <Link to="/admin" className={`nav-item ${location.pathname === '/admin' ? 'active' : ''}`}>
            Dashboard Overview
          </Link>
          <Link to="/admin/users" className={`nav-item ${location.pathname.includes('/admin/users') ? 'active' : ''}`}>
            User Management
          </Link>
          <Link to="/admin/stores" className={`nav-item ${location.pathname.includes('/admin/stores') ? 'active' : ''}`}>
            Store Management
          </Link>
          <Link to="/admin/orders" className={`nav-item ${location.pathname.includes('/admin/orders') ? 'active' : ''}`}>
            System Orders
          </Link>
          <Link to="/admin/settings" className={`nav-item ${location.pathname.includes('/admin/settings') ? 'active' : ''}`}>
            Global Settings
          </Link>
        </nav>
        <div className="admin-sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </aside>
      
      <main className="admin-main-content">
        <header className="admin-header">
           <h1>MyBar Food Delivery Admin</h1>
           <div className="admin-profile">
              <span>Super Admin</span>
           </div>
        </header>
        
        <div className="admin-content-area">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/users" element={<AdminUsers />} />
            <Route path="/stores" element={<AdminStores />} />
            <Route path="/orders" element={<AdminOrders />} />
            <Route path="/settings" element={<div className="admin-section"><h2>System Settings</h2><p>Configure app settings here.</p></div>} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
