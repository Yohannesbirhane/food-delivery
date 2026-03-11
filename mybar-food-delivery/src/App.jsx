import { Routes, Route } from 'react-router-dom'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import Landing from './pages/Landing'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import PlaceholderPage from './pages/PlaceholderPage'
import About from './pages/About'
import Menu from './pages/Menu'
import Stores from './pages/Stores'
import StoreDetails from './pages/StoreDetails'
import Contact from './pages/Contact'
import Dashboard from './pages/customer/Dashboard'
import Cart from './pages/customer/Cart'
import RapidaLanding from './pages/RapidaLanding'
import AdminDashboard from './pages/admin/AdminDashboard'

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/stores" element={<Stores />} />
          <Route path="/store/:id" element={<StoreDetails />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/rapida" element={<RapidaLanding />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
