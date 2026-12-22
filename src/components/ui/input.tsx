import * as React from 'react'
import { cn } from '@/lib/utils'

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-lg border border-[#cdd2e1] bg-white px-3 text-base md:text-sm outline-none focus:border-navy-500 focus:ring-4 focus:ring-navy-500/15 placeholder:text-muted-foreground',
        className
      )}
      {...props}
    />
  )
)
Input.displayName = 'Input'

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'flex w-full rounded-lg border border-[#cdd2e1] bg-white px-3 py-2 text-base md:text-sm outline-none focus:border-navy-500 focus:ring-4 focus:ring-navy-500/15 placeholder:text-muted-foreground',
        className
      )}
      {...props}
    />
  )
)
Textarea.displayName = 'Textarea'

export const Label = ({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) => (
  <label className={cn('text-sm font-medium text-navy-800 mb-1.5 block', className)} {...props} />
)

export const NativeSelect = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-lg border border-[#cdd2e1] bg-white px-3 text-base md:text-sm outline-none focus:border-navy-500 focus:ring-4 focus:ring-navy-500/15',
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
)
NativeSelect.displayName = 'NativeSelect'
