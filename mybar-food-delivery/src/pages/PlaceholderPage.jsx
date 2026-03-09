import React from 'react';

export default function PlaceholderPage({ title }) {
  return (
    <div style={{ padding: '6rem 2rem', textAlign: 'center', minHeight: '60vh' }}>
      <h1 style={{ fontSize: '3rem', fontFamily: 'Outfit', color: '#111827', marginBottom: '1rem' }}>{title}</h1>
      <p style={{ color: '#6b7280', fontSize: '1.2rem' }}>This page is coming soon.</p>
    </div>
  );
}
