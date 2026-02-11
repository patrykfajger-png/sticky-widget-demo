'use client';

import React, { useState } from 'react';

interface AddressInputProps {
  placeholder?: string;
  inputLocation?: string;
  trackingTaxonomy?: string;
  analyticsPrefix?: string;
  hideLabel?: boolean;
  trackingKeywords?: string;
  channel?: string;
  size?: string;
  onFocus?: () => void;
  onBlur?: () => void;
}

export const AddressInput: React.FC<AddressInputProps> = ({
  placeholder = 'Enter your home address',
  size = 'medium',
  onFocus,
  onBlur,
}) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Address submitted: ${value}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: size === 'small' ? '12px 16px' : '16px 20px',
            fontSize: size === 'small' ? '14px' : '16px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#0066cc';
            onFocus?.();
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#ddd';
            onBlur?.();
          }}
        />
        <button
          type="submit"
          style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: '#0066cc',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: size === 'small' ? '8px 16px' : '10px 20px',
            fontSize: size === 'small' ? '13px' : '14px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#0052a3')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#0066cc')}
        >
          Get Offer
        </button>
      </div>
    </form>
  );
};
