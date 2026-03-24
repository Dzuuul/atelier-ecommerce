import * as React from "react"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "tertiary";
}

export function Badge({ className = "", variant = "tertiary", ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-3xl px-3 py-1 font-sans text-label-md tracking-wider uppercase";
  const variantStyles = variant === "tertiary" 
    ? "bg-tertiary text-on-tertiary" 
    : "bg-surface-container-high text-on-surface";
    
  return (
    <div className={`${baseStyles} ${variantStyles} ${className}`} {...props} />
  )
}
