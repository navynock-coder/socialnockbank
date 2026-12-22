import * as SwitchPrimitive from '@radix-ui/react-switch'
import { cn } from '@/lib/utils'

export function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        'relative h-7 w-12 shrink-0 rounded-full bg-[#d3d7e4] transition-colors data-[state=checked]:bg-navy-500',
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block w-6 h-6 bg-white rounded-full shadow translate-x-0.5 data-[state=checked]:translate-x-[22px] transition-transform" />
    </SwitchPrimitive.Root>
  )
}
