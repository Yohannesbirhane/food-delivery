import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './RapidaLanding.css';

export default function RapidaLanding() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Calculate normalized smooth parallax movement based on cursor
    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;
    setMousePos({ x, y });
  };

  return (
    <div className="rapida-wrapper" onMouseMove={handleMouseMove}>
      
      {/* Glassmorphism Navigation */}
      <nav className="rapida-nav">
        <div className="rapida-logo">Rapida</div>
        <div className="rapida-links">
          <a href="#">Services</a>
          <a href="#">About Us</a>
          <a href="#">Vacancies</a>
          <a href="#">Contacts</a>
        </div>
      </nav>

      {/* Hero Content */}
      <main className="rapida-hero">
        
        {/* Massive Background Text w/ Parallax */}
        <div 
          className="bg-text-delivery"
          style={{ transform: `translate(calc(-50% + ${mousePos.x * -3}px), calc(-50% + ${mousePos.y * -3}px))` }}
        >
          DELIVERY
        </div>

        {/* Floating Drone SVG w/ Parallax */}
        <div 
          className="drone-wrapper"
          style={{ transform: `translate(${mousePos.x * 2}px, ${mousePos.y * 2}px)` }}
        >
          {/* Detailed Drone Vector mock */}
          <svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Drone Body */}
            <rect x="150" y="100" width="100" height="40" rx="20" fill="#0F3A3A" />
            
            {/* Light Indicator */}
            <circle cx="200" cy="120" r="8" fill="#2ECC71">
              <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite" />
            </circle>

            {/* Drone Arms */}
            <line x1="160" y1="120" x2="80" y2="80" stroke="#0F3A3A" strokeWidth="12" strokeLinecap="round" />
            <line x1="240" y1="120" x2="320" y2="80" stroke="#0F3A3A" strokeWidth="12" strokeLinecap="round" />

            {/* Propeller Motors */}
            <rect x="65" y="70" width="30" height="20" rx="6" fill="#1ABC9C" />
            <rect x="305" y="70" width="30" height="20" rx="6" fill="#1ABC9C" />

            {/* Propellers (Spin animated via CSS) */}
            <g className="propeller-spin" style={{ transformOrigin: "80px 75px" }}>
               <ellipse cx="80" cy="70" rx="45" ry="6" fill="#F1C40F" opacity="0.8" />
            </g>
            <g className="propeller-spin" style={{ transformOrigin: "320px 75px" }}>
               <ellipse cx="320" cy="70" rx="45" ry="6" fill="#F1C40F" opacity="0.8" />
            </g>

            {/* Carrying strings */}
            <line x1="170" y1="140" x2="150" y2="200" stroke="#0F3A3A" strokeWidth="4" />
            <line x1="230" y1="140" x2="250" y2="200" stroke="#0F3A3A" strokeWidth="4" />

            {/* Package Box (Rapida) */}
            <rect x="130" y="200" width="140" height="80" rx="8" fill="#E67E22" />
            <polygon points="130,220 270,220 270,230 130,230" fill="#D35400" />
            <rect x="160" y="200" width="80" height="80" fill="#F39C12" />
            <text x="200" y="245" fill="#FFF" fontSize="22" fontWeight="bold" textAnchor="middle" letterSpacing="1">RAPIDA</text>
          </svg>
        </div>

        {/* Rotating Circular Badge */}
        <div className="rotating-badge">
          <svg viewBox="0 0 100 100">
            <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="transparent" />
            <text>
              <textPath href="#circlePath" startOffset="0%">
                ★ The fastest way to enjoy Rapida ★
              </textPath>
            </text>
          </svg>
          <div className="badge-center-icon"></div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="mouse"></div>
          <span className="scroll-text">Scroll Down</span>
        </div>

      </main>
    </div>
  );
}