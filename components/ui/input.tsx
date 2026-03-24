import * as React from "react"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        <input
          ref={ref}
          className={`
            w-full min-h-[44px] rounded-xl px-4 text-body-md transition-all duration-300 font-sans outline-none
            ${error 
              ? "bg-error-container text-on-error-container placeholder:text-on-error-container/60 ring-2 ring-error/50" 
              : "bg-surface-container-high text-on-surface placeholder:text-on-surface/50 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/40 focus:shadow-sm"}
            ${className}
          `}
          {...props}
        />
        {error && (
          <span className="text-body-md text-error font-sans pl-1">{error}</span>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"
