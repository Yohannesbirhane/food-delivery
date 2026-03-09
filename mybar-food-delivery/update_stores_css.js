const fs = require('fs');
let css = fs.readFileSync('src/pages/Stores.css', 'utf-8');

const newStyles = \
.stores-page {
  background-color: var(--bg-light, #f8f9fa);
  min-height: calc(100vh - 80px);
  padding-bottom: 6rem;
  font-family: 'Inter', sans-serif;
  color: var(--text-dark, #111827);
  transition: background-color 0.3s ease, color 0.3s ease;
}

body.dark-mode .stores-page {
  background-color: var(--bg-dark, #0f172a);
  color: var(--text-light, #f8fafc);
}

/* Hero Section */
.stores-hero {
  position: relative;
  background: linear-gradient(135deg, var(--primary-red, #ef4444) 0%, #b91c1c 100%);
  padding: 6rem 2rem;
  text-align: center;
  color: white;
  overflow: hidden;
  border-radius: 0 0 3rem 3rem;
  margin-bottom: 4rem;
  box-shadow: 0 20px 25px -5px rgba(239, 68, 68, 0.2);
}

body.dark-mode .stores-hero {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

/* Add a cool floating background pattern */
.stores-hero::before {
  content: '';
  position: absolute;
  top: -50%;
  left: 50%;
  transform: translateX(-50%);
  width: 1000px;
  height: 1000px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
  pointer-events: none;
  animation: pulseGlow 8s infinite alternate ease-in-out;
}

.stores-hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  margin: 0 auto;
}

.stores-hero h1 {
  font-family: 'Outfit', sans-serif;
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  line-height: 1.2;
  text-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  animation: fadeInUp 0.6s ease forwards;
}

.stores-hero p {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 3rem;
  animation: fadeInUp 0.6s ease forwards 0.1s;
  animation-fill-mode: both;
}

/* Search Bar */
.search-wrapper {
  display: flex;
  align-items: center;
  background: white;
  padding: 0.5rem 1.5rem;
  border-radius: 999px;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  animation: fadeInUp 0.6s ease forwards 0.2s;
  animation-fill-mode: both;
}

.search-wrapper:focus-within {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

body.dark-mode .search-wrapper {
  background: #1e293b;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.search-icon {
  color: var(--primary-red, #ef4444);
  margin-right: 1rem;
  transition: transform 0.3s ease;
}

.search-wrapper:focus-within .search-icon {
  transform: rotate(-10deg) scale(1.1);
}

.search-wrapper input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  padding: 1.2rem 0;
  font-size: 1.1rem;
  color: #111827;
  font-family: 'Inter', sans-serif;
}

body.dark-mode .search-wrapper input {
  color: #f8fafc;
}

body.dark-mode .search-wrapper input::placeholder {
  color: #94a3b8;
}

/* Main Content & Categories */
.stores-main {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}

.store-categories {
  margin-bottom: 4rem;
  text-align: center;
}

.store-categories h3 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: inherit;
  font-weight: 700;
  display: none; /* Hide the raw 'Categories:' text, makes it cleaner just having pills */
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.category-btn {
  background: white;
  border: 2px solid #e2e8f0;
  color: #475569;
  padding: 0.8rem 1.8rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  font-family: 'Inter', sans-serif;
}

body.dark-mode .category-btn {
  background: #1e293b;
  border-color: #334155;
  color: #cbd5e1;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.2);
}

.category-btn:hover {
  transform: translateY(-3px);
  border-color: var(--primary-red, #ef4444);
  color: var(--primary-red, #ef4444);
  box-shadow: 0 10px 15px -3px rgba(239, 68, 68, 0.15);
}

body.dark-mode .category-btn:hover {
  border-color: var(--primary-red, #ef4444);
  color: #f8fafc;
}

.category-btn.active {
  background: var(--primary-red, #ef4444);
  border-color: var(--primary-red, #ef4444);
  color: white;
  box-shadow: 0 10px 20px -5px rgba(239, 68, 68, 0.4);
  transform: translateY(-3px);
}

/* Responsive */
@media (max-width: 768px) {
  .stores-hero {
    padding: 4rem 1.5rem;
    border-radius: 0 0 2rem 2rem;
  }
  
  .stores-hero h1 {
    font-size: 2.5rem;
  }
  
  .search-wrapper {
    padding: 0.25rem 1rem;
  }
  
  .category-list {
    gap: 0.5rem;
    overflow-x: auto;
    flex-wrap: nowrap;
    justify-content: flex-start;
    padding-bottom: 1rem;
    -webkit-overflow-scrolling: touch;
  }
  
  .category-btn {
    white-space: nowrap;
  }
}
\;

const gridIndex = css.indexOf('/* Grid */');
if (gridIndex !== -1) {
  const finalCss = newStyles + '\n\n' + css.substring(gridIndex);
  fs.writeFileSync('src/pages/Stores.css', finalCss);
  console.log('Stores.css updated successfully.');
} else {
  console.log('Could not find /* Grid */ marker.');
}
