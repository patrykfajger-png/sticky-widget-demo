'use client';

import React from 'react';

export const Breadcrumbs: React.FC = () => {
  return (
    <nav style={{
      fontSize: '13px',
      color: '#666',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    }}>
      <a href="/" style={{ color: '#666', textDecoration: 'none' }}>Home</a>
      <span>/</span>
      <a href="/articles" style={{ color: '#666', textDecoration: 'none' }}>Articles</a>
      <span>/</span>
      <span style={{ color: '#333' }}>7 Steps to Calculate How Much House You Can Afford</span>
    </nav>
  );
};

export const ArticleMetadata: React.FC = () => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '32px',
      paddingBottom: '24px',
      borderBottom: '1px solid #e5e5e5',
    }}>
      {/* Author avatar */}
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        backgroundColor: '#0066cc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: '18px',
      }}>
        OD
      </div>

      {/* Author info */}
      <div>
        <div style={{ fontWeight: 600, fontSize: '14px', color: '#333', marginBottom: '4px' }}>
          Opendoor Editorial Team
        </div>
        <div style={{ fontSize: '13px', color: '#666' }}>
          Updated February 11, 2026 · 8 min read
        </div>
      </div>

      {/* Share buttons */}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
        <button style={{
          padding: '8px 16px',
          border: '1px solid #ddd',
          borderRadius: '6px',
          background: 'white',
          cursor: 'pointer',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <span>🔗</span> Share
        </button>
        <button style={{
          padding: '8px 16px',
          border: '1px solid #ddd',
          borderRadius: '6px',
          background: 'white',
          cursor: 'pointer',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <span>🔖</span> Save
        </button>
      </div>
    </div>
  );
};

export const RelatedArticles: React.FC = () => {
  const articles = [
    'First-Time Home Buyer Guide',
    'How to Get Pre-Approved for a Mortgage',
    'Understanding Down Payment Requirements',
  ];

  return (
    <div style={{
      marginTop: '60px',
      padding: '40px',
      backgroundColor: '#f9f9f9',
      borderRadius: '12px',
    }}>
      <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' }}>
        Related Articles
      </h3>
      <div style={{ display: 'grid', gap: '16px' }}>
        {articles.map((title, index) => (
          <a
            key={index}
            href="#"
            style={{
              display: 'block',
              padding: '20px',
              backgroundColor: 'white',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#333',
              border: '1px solid #e5e5e5',
              transition: 'box-shadow 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '16px', fontWeight: 600 }}>{title}</div>
            <div style={{ fontSize: '13px', color: '#666', marginTop: '8px' }}>
              5 min read →
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
