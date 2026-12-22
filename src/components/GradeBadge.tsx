import { useGradeLevel } from '@/contexts/GradeLevelContext'
import { GRADE_LEVEL_LABEL } from '@/lib/vocab'

// ป้ายบอกระดับชั้นที่กำลังดูอยู่ แสดงข้างหัวข้อของแต่ละหน้า (เปลี่ยนระดับได้ที่แถบเมนูบน)
export function GradeBadge() {
  const { gradeLevel } = useGradeLevel()
  return (
    <span className="ml-1 inline-flex items-center whitespace-nowrap rounded-full bg-gold-100 px-3 py-1 align-middle font-sans text-xs font-semibold tracking-normal text-gold-700">
      ระดับ {GRADE_LEVEL_LABEL[gradeLevel]}
    </span>
  )
}
