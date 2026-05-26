
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center px-8 py-3 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variants = {
    primary: 'bg-dental-blue text-white hover:bg-dental-dark shadow-lg shadow-blue-200 focus:ring-blue-500',
    secondary: 'bg-white text-dental-blue border-2 border-dental-blue hover:bg-blue-50 focus:ring-blue-500',
    outline: 'bg-transparent text-slate-600 border border-slate-200 hover:border-dental-blue hover:text-dental-blue focus:ring-slate-400'
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
