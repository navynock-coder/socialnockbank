import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@/lib/utils'

export const Tabs = TabsPrimitive.Root

export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn('inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#e6e9f3] p-1', className)}
      {...props}
    />
  )
}

export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-navy-800 transition-colors data-[state=active]:bg-white data-[state=active]:font-semibold data-[state=active]:text-navy-700 data-[state=active]:shadow-sm md:px-5',
        className
      )}
      {...props}
    />
  )
}

export const TabsContent = TabsPrimitive.Content
