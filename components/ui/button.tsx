import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "hero" | "ghost" | "secondary";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-sans text-label-md rounded-3xl transition-all duration-300 min-h-[44px] px-8 cursor-pointer active:scale-95";
    let variantStyles = "";

    switch (variant) {
      case "primary":
        variantStyles = "bg-primary text-on-primary hover:bg-primary-container";
        break;
      case "hero":
        variantStyles = "bg-gradient-to-b from-primary to-primary-container text-on-primary hover:brightness-110 shadow-ambient";
        break;
      case "ghost":
        variantStyles = "bg-transparent text-primary hover:bg-surface-container-low";
        break;
      case "secondary":
        variantStyles = "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low shadow-sm";
        break;
    }

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${className}`}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
