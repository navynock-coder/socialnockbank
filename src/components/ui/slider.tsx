import * as SliderPrimitive from '@radix-ui/react-slider'
import { cn } from '@/lib/utils'

export function Slider({ className, ...props }: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      className={cn('relative flex items-center select-none touch-none w-full h-5', className)}
      {...props}
    >
      <SliderPrimitive.Track className="bg-navy-100 relative grow rounded-full h-1.5">
        <SliderPrimitive.Range className="absolute bg-navy-500 rounded-full h-full" />
      </SliderPrimitive.Track>
      {(props.value ?? props.defaultValue ?? [0]).map((_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          className="block h-6 w-6 rounded-full bg-white shadow-[0_1px_5px_rgb(22_28_61/0.35)] focus:outline-none focus:ring-4 focus:ring-navy-500/25"
        />
      ))}
    </SliderPrimitive.Root>
  )
}
