import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  // Removed font-serif, increased radius slightly for modern look
  const baseStyles = "py-3.5 px-6 rounded-xl font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] text-sm tracking-wide";
  
  const variants = {
    primary: "bg-augusta-green text-white hover:bg-emerald-900 shadow-md shadow-emerald-900/10",
    secondary: "bg-augusta-yellow text-augusta-green hover:bg-yellow-500 shadow-md",
    outline: "border-[1.5px] border-augusta-green text-augusta-green hover:bg-augusta-green/5",
    ghost: "bg-transparent text-augusta-green hover:bg-gray-100"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};