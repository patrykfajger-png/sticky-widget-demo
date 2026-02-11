import React from 'react';

// Mock Box component from @opendoor/bricks-next
export const Box: React.FC<any> = ({ children, backgroundColor, borderRadius, padding, shadowColor, shadowOffset, shadowRadius, ...props }) => {
  const style: React.CSSProperties = {
    backgroundColor: backgroundColor === '$backgroundTertiary' ? '#f5f5f5' : backgroundColor,
    borderRadius: borderRadius === '$16x' ? '16px' : borderRadius,
    padding: padding === '$12x' ? '48px' : padding,
    boxShadow: shadowColor ? `${shadowOffset?.width || 0}px ${shadowOffset?.height || 0}px ${shadowRadius || 0}px ${shadowColor}` : undefined,
  };

  return <div style={style}>{children}</div>;
};

// Mock Text component from @opendoor/bricks-next
export const Text: React.FC<any> = ({ children, tag = 'p', typography, color, marginBottom, ...props }) => {
  const Tag = tag as keyof React.JSX.IntrinsicElements;

  const style: React.CSSProperties = {
    color: color === '$contentPrimary' ? '#000' : color === '$contentTertiary' ? '#666' : color,
    marginBottom: marginBottom === '$4x' ? '16px' : marginBottom === '$8x' ? '32px' : marginBottom,
    fontSize: typography === '$subheaderMedium' ? '20px' : typography === '$bodyMedium' ? '16px' : '16px',
    fontWeight: typography === '$subheaderMedium' ? 600 : 400,
  };

  return <Tag style={style}>{children}</Tag>;
};
