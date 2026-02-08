import { motion } from "framer-motion";
import { ReactNode } from "react";
import { borderRadius } from "@/design/tokens";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

export const Button = ({
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  children,
  className = "",
}: ButtonProps) => {
  // Using Tailwind classes that map to design tokens (see tailwind.config.ts)
  const baseStyles = "font-medium transition-all cursor-pointer select-none";

  const variants = {
    // These Tailwind classes map to our design tokens:
    // bg-quantum-deepIndigo → colors.quantum.deepIndigo
    // bg-quantum-electricBlue → colors.quantum.electricBlue
    // hover:bg-quantum-hover → colors.hover
    primary: "bg-quantum-deepIndigo text-white hover:bg-opacity-90",
    secondary: "bg-quantum-electricBlue text-white hover:bg-opacity-90",
    ghost: "bg-transparent text-quantum-deepIndigo hover:bg-quantum-hover",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      style={{ borderRadius: borderRadius.lg }} // Using token directly for dynamic values
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {children}
    </motion.button>
  );
};
