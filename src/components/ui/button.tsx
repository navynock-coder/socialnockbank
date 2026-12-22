import * as React from 'react'
import { cn } from '@/lib/utils'

type Variant = 'default' | 'outline' | 'ghost' | 'destructive' | 'orange'
type Size = 'default' | 'sm' | 'lg' | 'icon'

const variantClasses: Record<Variant, string> = {
  default: 'bg-navy-600 text-white hover:bg-navy-700',
  outline: 'bg-navy-50 text-navy-700 hover:bg-navy-100',
  ghost: 'bg-transparent hover:bg-navy-50 text-navy-700',
  destructive: 'bg-red-600 text-white hover:bg-red-700',
  orange: 'bg-gold-400 text-navy-900 hover:bg-gold-300',
}

const sizeClasses: Record<Size, string> = {
  default: 'h-11 px-5 text-sm',
  sm: 'h-9 px-4 text-xs',
  lg: 'h-12 px-7 text-base',
  icon: 'h-10 w-10',
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,scale] active:scale-[0.97] disabled:opacity-45 disabled:pointer-events-none whitespace-nowrap',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'
