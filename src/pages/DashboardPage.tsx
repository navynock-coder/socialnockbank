import { GradeBadge } from '@/components/GradeBadge'
import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { Printer } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LoadingBlock } from '@/components/ui/spinner'
import { useAllItems } from '@/hooks/useItems'
import { useSchools } from '@/hooks/useSchools'
import { STRANDS, STRAND_COLORS, YEARS } from '@/lib/vocab'
import { supabase } from '@/lib/supabase'

// ยิ่งออกมาก ยิ่งครามเข้ม
function heatColor(pct: number) {
  if (pct >= 40) return { bg: '#2c3e8e', text: '#ffffff' }
  if (pct >= 25) return { bg: '#7089da', text: '#10163a' }
  if (pct >= 15) return { bg: '#c3cff2', text: '#1f2a5e' }
  return { bg: '#f0f3fc', text: '#626a85' }
}

export default function DashboardPage() {
  const { items, loading } = useAllItems()
  const { schools, loading: schoolsLoading } = useSchools()
  const navigate = useNavigate()
  const [paperCount, setPaperCount] = React.useState<number | null>(null)
  const printRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    supabase
      .from('papers')
      .select('id', { count: 'exact', head: true })
      .then(({ count }) => setPaperCount(count ?? 0))
  }, [])

  const activeSchools = schools.filter((s) => s.is_active)

  // ----- Heatmap: strand (row) x school (col) -> % ของข้อในสาระนั้น เทียบกับข้อทั้งหมดของโรงเรียนนั้น
  const heatmap = React.useMemo(() => {
    const bySchoolTotal = new Map<string, number>()
    const bySchoolStrand = new Map<string, number>()
    for (const it of items) {
      if (!it.school) continue
      bySchoolTotal.set(it.school, (bySchoolTotal.get(it.school) ?? 0) + 1)
      const key = `${it.school}::${it.strand}`
      bySchoolStrand.set(key, (bySchoolStrand.get(key) ?? 0) + 1)
    }
    return { bySchoolTotal, bySchoolStrand }
  }, [items])

  const top15Subtopics = React.useMemo(() => {
    const counts = new Map<string, number>()
    for (const it of items) {
      if (!it.subtopic) continue
      counts.set(it.subtopic, (counts.get(it.subtopic) ?? 0) + 1)
    }
    return Array.from(counts.entries())
      .map(([subtopic, count]) => ({ subtopic, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15)
  }, [items])

  const yearlyTrend = React.useMemo(() => {
    return YEARS.map((y) => {
      const row: Record<string, number | string> = { year: `ปี ${y}` }
      for (const s of STRANDS) {
        row[s] = items.filter((it) => it.year === y && it.strand === s).length
      }
      return row
    })
  }, [items])

  const totalYears = new Set(items.map((it) => it.year)).size

  const handleGoToBank = (schoolCode: string, strand: string) => {
    navigate(`/items?school=${encodeURIComponent(schoolCode)}&strand=${encodeURIComponent(strand)}`)
  }

  const handlePrintHeatmap = () => {
    const style = document.createElement('style')
    style.id = 'a3-print-style'
    style.innerHTML = `@page { size: A3 landscape; margin: 10mm; }`
    document.head.appendChild(style)
    window.print()
    setTimeout(() => style.remove(), 500)
  }

  if (loading || schoolsLoading) return <LoadingBlock />

  return (
    <div className="space-y-6">
      <section className="lab-surface no-print rounded-2xl px-6 pb-7 pt-9 md:px-12 md:pb-10 md:pt-14">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl md:leading-[1.15]">
          คลังข้อสอบสังคมศึกษา
        </h1>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-lg text-white/90">
          ภาพรวมข้อสอบทุกสนามในที่เดียว <GradeBadge />
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button variant="orange" size="lg" onClick={() => navigate('/studio')}>เปิดห้องจัดชุด</Button>
          <Button size="lg" className="bg-white/15 hover:bg-white/25" onClick={() => navigate('/items')}>ดูคลังข้อสอบ</Button>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/25 pt-7 md:mt-14 lg:grid-cols-4">
          <HeroStat label="ข้อสอบทั้งหมด" value={items.length.toLocaleString()} />
          <HeroStat label="โรงเรียน" value={activeSchools.length.toString()} />
          <HeroStat label="ปีที่มีข้อสอบ" value={totalYears.toString()} />
          <HeroStat label="ชุดที่ออกแล้ว" value={(paperCount ?? 0).toString()} />
        </dl>
      </section>

      {/* Heatmap */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>แต่ละโรงเรียนเน้นสาระไหน</CardTitle>
            <p className="text-sm text-muted-foreground">Master Heatmap: % ของข้อในสาระนั้นต่อข้อทั้งหมดของโรงเรียน</p>
          </div>
          <Button variant="outline" size="sm" onClick={handlePrintHeatmap} className="no-print">
            <Printer className="h-4 w-4" /> พิมพ์ Heatmap (A3 แนวนอน)
          </Button>
        </CardHeader>
        <CardContent>
          <div ref={printRef} className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-1 text-sm">
              <thead>
                <tr>
                  <th className="sticky left-0 bg-white py-2 pr-3 text-left text-xs font-medium text-muted-foreground">
                    สาระ \ โรงเรียน
                  </th>
                  {activeSchools.map((s) => (
                    <th key={s.code} className="min-w-[90px] px-2 py-2 align-bottom text-xs font-medium text-navy-800">
                      {s.name_th}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {STRANDS.map((strand) => (
                  <tr key={strand}>
                    <td className="sticky left-0 whitespace-nowrap bg-white py-2 pr-3 font-medium text-navy-900">
                      {strand}
                    </td>
                    {activeSchools.map((s) => {
                      const total = heatmap.bySchoolTotal.get(s.code) ?? 0
                      const count = heatmap.bySchoolStrand.get(`${s.code}::${strand}`) ?? 0
                      const pct = total > 0 ? (count / total) * 100 : 0
                      const { bg, text } = heatColor(pct)
                      return (
                        <td
                          key={s.code}
                          className="h-11 cursor-pointer rounded-md text-center font-semibold transition-opacity hover:opacity-80"
                          style={{ background: bg, color: text, printColorAdjust: 'exact' }}
                          onClick={() => handleGoToBank(s.code, strand)}
                          title={`${count} ข้อ จาก ${total} ข้อ`}
                        >
                          {total > 0 ? `${pct.toFixed(0)}%` : '-'}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground no-print">
            <LegendDot color="#2c3e8e" label="40% ขึ้นไป" />
            <LegendDot color="#7089da" label="25-39%" />
            <LegendDot color="#c3cff2" label="15-24%" />
            <LegendDot color="#f0f3fc" border label="ต่ำกว่า 15%" />
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6 no-print">
        <Card>
          <CardHeader>
            <CardTitle>15 หัวข้อย่อยที่ออกบ่อยที่สุด</CardTitle>
          </CardHeader>
          <CardContent className="h-[420px]">
            {top15Subtopics.length === 0 ? (
              <EmptyState />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={top15Subtopics} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid stroke="#e3e6ef" horizontal={false} />
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis
                    type="category"
                    dataKey="subtopic"
                    width={150}
                    tick={{ fontSize: 13 }}
                  />
                  <Tooltip />
                  <Bar dataKey="count" fill="#4a64c9" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>เทรนด์รายปีแยกตามสาระ (ปี {YEARS[0]}-{YEARS[YEARS.length - 1]})</CardTitle>
          </CardHeader>
          <CardContent className="h-[420px]">
            {items.length === 0 ? (
              <EmptyState />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={yearlyTrend}>
                  <CartesianGrid stroke="#e3e6ef" vertical={false} />
                  <XAxis dataKey="year" tick={{ fontSize: 13 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  {STRANDS.map((s) => (
                    <Line key={s} type="monotone" dataKey={s} stroke={STRAND_COLORS[s]} strokeWidth={2.5} dot={{ r: 3 }} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="text-sm text-white/85">{label}</dt>
      <dd className="font-display text-4xl font-bold leading-tight tracking-tight tabular-nums md:text-5xl">{value}</dd>
    </div>
  )
}

function LegendDot({ color, label, border }: { color: string; label: string; border?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="h-3 w-3 rounded-sm inline-block"
        style={{ background: color, border: border ? '1px solid #cbd5e1' : undefined }}
      />
      {label}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
      ยังไม่มีข้อมูลข้อสอบ — ไปที่หน้า "นำเข้าข้อมูล" เพื่อเริ่มนำเข้าคลังข้อสอบจริง
    </div>
  )
}
