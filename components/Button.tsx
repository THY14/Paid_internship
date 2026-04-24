import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--brand)] text-white hover:opacity-90",
  secondary:
    "border border-[var(--border-strong)] bg-white text-[#4d5460] hover:bg-[#f9f9f9]",
  ghost:
    "text-[var(--brand)] hover:bg-[#fff1e0]",
  danger:
    "border border-[#ffb6a3] text-[#d24512] hover:bg-[#fff5f2]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[14px]",
  md: "px-6 py-3 text-[15px]",
  lg: "px-8 py-4 text-[16px]",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] disabled:opacity-50 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
