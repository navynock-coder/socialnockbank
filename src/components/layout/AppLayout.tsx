import { Outlet } from 'react-router-dom'
import { TopNav } from './TopNav'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background print:bg-white">
      <TopNav />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-6 md:px-8 print:max-w-none print:p-6">
        <Outlet />
      </main>
    </div>
  )
}
