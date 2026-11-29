import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'black' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-mono font-medium rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variantStyles = {
    primary: 'bg-[#23c694] hover:bg-[#3ad7a6] text-[#040706] font-bold shadow-lg shadow-[#23c694]/20',
    secondary: 'bg-white hover:bg-[#dce3e0] text-[#040706] font-semibold shadow-md',
    black: 'bg-[#070a09] hover:bg-[#0f5e4a] text-[#f7faf9] border border-[#1e2d27] shadow-xl',
    outline: 'bg-transparent hover:bg-[#0f5e4a]/15 text-[#dce3e0] border border-[#1e2d27] hover:border-[#23c694]/50',
    ghost: 'bg-transparent hover:bg-white/[0.04] text-[#a8b0ad] hover:text-white'
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-xs tracking-wider uppercase',
    lg: 'px-7 py-3.5 text-sm tracking-wider uppercase'
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size] || sizeStyles.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
