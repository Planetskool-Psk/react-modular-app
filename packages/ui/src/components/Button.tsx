import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className,
  style,
  disabled,
  ...rest 
}: ButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          background: disabled ? '#9CA3AF' : '#3B82F6',
          color: 'white',
          border: '1px solid transparent',
        };
      case 'secondary':
        return {
          background: 'white',
          color: '#374151',
          border: '1px solid #D1D5DB',
        };
      case 'danger':
        return {
          background: disabled ? '#FCA5A5' : '#EF4444',
          color: 'white',
          border: '1px solid transparent',
        };
      default:
        return {};
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return { padding: '6px 12px', fontSize: '14px' };
      case 'md':
        return { padding: '8px 16px', fontSize: '16px' };
      case 'lg':
        return { padding: '12px 24px', fontSize: '18px' };
      default:
        return {};
    }
  };

  return (
    <button
      {...rest}
      disabled={disabled}
      className={className}
      style={{
        borderRadius: 6,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontWeight: 500,
        transition: 'all 0.2s',
        ...getSizeStyles(),
        ...getVariantStyles(),
        ...style
      }}
    >
      {children}
    </button>
  );
}
