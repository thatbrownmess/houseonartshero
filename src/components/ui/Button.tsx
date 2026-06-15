import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'accent';
  children: React.ReactNode;
}

export function Button({ variant = 'default', children, className = '', ...props }: ButtonProps) {
  const baseStyles = "px-[15px] py-[9px] uppercase tracking-[0.01em] text-caption transition-colors duration-200 border border-solid rounded-none";
  
  const variants = {
    default: "border-bone-white text-bone-white hover:border-gunmetal-blue",
    accent: "border-gunmetal-blue text-bone-white hover:border-bone-white",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
