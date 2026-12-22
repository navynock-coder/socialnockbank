import type { ReactNode } from 'react'

// หัวหน้าเพจแบบเดียวกันทุกหน้า: ชื่อใหญ่ คำอธิบายสั้น และปุ่ม/ตัวเลือกด้านขวา
export function PageHeader({
  title,
  description,
  children,
}: {
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="no-print flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pb-3 pt-2 md:pt-4">
      <div className="min-w-0 max-w-2xl">
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-navy-900 md:text-4xl">{title}</h1>
        {description && <p className="mt-2 text-base text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex max-w-full flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}
