import * as React from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useGradeLevel } from '@/contexts/GradeLevelContext'
import { GRADE_LEVELS, GRADE_LEVEL_LABEL, type GradeLevel } from '@/lib/vocab'
import { cn } from '@/lib/utils'

// short = ชื่อบนแถบเมนู (จอกว้าง), label = ชื่อเต็มในเมนูมือถือ
const menuItems: { to: string; short: string; label: string; end?: boolean }[] = [
  { to: '/', short: 'แดชบอร์ด', label: 'แดชบอร์ด', end: true },
  { to: '/items', short: 'คลังข้อสอบ', label: 'คลังข้อสอบ' },
  { to: '/studio', short: 'ห้องจัดชุด', label: 'ห้องคลังข้อสอบ SOCIALBANK' },
  { to: '/generator', short: 'ออกชุด', label: 'ออกชุดข้อสอบ' },
  { to: '/print', short: 'พิมพ์', label: 'พิมพ์ชุดข้อสอบ' },
  { to: '/export', short: 'ต้นฉบับ', label: 'ข้อสอบต้นฉบับ' },
  { to: '/dna', short: 'School DNA', label: 'School DNA Card' },
  { to: '/gate-results', short: 'ผลสอบ', label: 'ผลสอบประตูจับเวลา' },
  { to: '/import', short: 'นำเข้า', label: 'นำเข้าข้อมูล' },
]

function GradeSelect() {
  const { gradeLevel, setGradeLevel } = useGradeLevel()
  return (
    <select
      aria-label="ระดับชั้นของคลังข้อสอบ"
      value={gradeLevel}
      onChange={(e) => setGradeLevel(e.target.value as GradeLevel)}
      className="h-9 min-w-0 rounded-full bg-navy-50 pl-3 pr-2 text-xs sm:text-sm font-semibold text-navy-700 hover:bg-navy-100"
    >
      {GRADE_LEVELS.map((g) => (
        <option key={g} value={g}>
          {GRADE_LEVEL_LABEL[g]}
        </option>
      ))}
    </select>
  )
}

export function TopNav() {
  const { user, signOut } = useAuth()
  const { pathname } = useLocation()
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => setOpen(false), [pathname])

  // เมนูเต็มจอเปิดอยู่: กันหน้าหลังเลื่อน และกด Esc เพื่อปิด
  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    // ขยายจอจนแถบเมนูเต็มแสดง → ปิดเมนูเต็มจอ ไม่ให้หน้าค้างเลื่อนไม่ได้
    const wide = window.matchMedia('(min-width: 80rem)')
    const onWide = () => wide.matches && setOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <>
      <div className="no-print sticky top-0 z-40 border-b border-navy-900/10 bg-white/85 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-4 md:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <img src="/socialnock-logo.png" alt="" className="h-9 w-9" />
            <span className="font-display text-lg font-bold tracking-tight text-navy-900">SocialBank</span>
          </Link>

          <nav aria-label="เมนูหลัก" className="mx-auto hidden items-center xl:flex">
            {menuItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'relative whitespace-nowrap px-3 py-4 text-sm transition-colors',
                    isActive
                      ? 'font-semibold text-navy-900 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-full after:bg-gold-400'
                      : 'text-navy-900/75 hover:text-navy-600'
                  )
                }
              >
                {item.short}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex min-w-0 items-center gap-1 xl:ml-0 xl:shrink-0">
            <GradeSelect />
            <button
              onClick={signOut}
              title={`ออกจากระบบ${user?.email ? ` (${user.email})` : ''}`}
              aria-label="ออกจากระบบ"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-navy-700 hover:bg-navy-50 xl:flex"
            >
              <LogOut size={18} />
            </button>
            <button
              data-menu
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'}
              aria-expanded={open}
              className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-navy-900 xl:hidden"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="no-print anim-drop fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto bg-white px-6 pb-10 pt-4 xl:hidden">
          <nav aria-label="เมนูหลัก" className="mx-auto max-w-lg">
            {menuItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block py-2.5 font-display text-2xl font-semibold tracking-tight',
                    isActive ? 'text-navy-500' : 'text-navy-900'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
              <p className="truncate">{user?.email}</p>
              <button onClick={signOut} className="mt-1 flex items-center gap-2 py-2 text-base font-medium text-navy-600">
                <LogOut size={18} /> ออกจากระบบ
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
