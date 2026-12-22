import * as React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { Input, Label } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function LoginPage() {
  const { signIn, signUp, session } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mode, setMode] = React.useState<'login' | 'signup'>('login')
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)
  const [info, setInfo] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)

  React.useEffect(() => {
    if (session) {
      const from = (location.state as { from?: string })?.from ?? '/'
      navigate(from, { replace: true })
    }
  }, [session, navigate, location])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setInfo(null)
    setBusy(true)
    const fn = mode === 'login' ? signIn : signUp
    const { error } = await fn(email, password)
    setBusy(false)
    if (error) {
      setError(error)
    } else if (mode === 'signup') {
      setInfo('สมัครสมาชิกสำเร็จ กรุณาตรวจสอบอีเมลเพื่อยืนยันตัวตน (หรือเข้าสู่ระบบได้เลยหากปิดการยืนยันอีเมลไว้)')
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <img src="/socialnock-logo.png" alt="SOCIALNOCK" className="mb-5 h-24 w-24" />
          <h1 className="text-4xl font-bold tracking-tight text-navy-900">SocialBank</h1>
          <p className="mt-2 text-lg text-muted-foreground">คลังข้อสอบสังคมศึกษา ครูน็อค</p>
        </div>

        <div className="card p-6 md:p-8">
          <div className="mb-6 flex gap-1 rounded-full bg-[#e6e9f3] p-1">
            <button
              className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
                mode === 'login' ? 'bg-white font-semibold text-navy-700 shadow-sm' : 'text-navy-800'
              }`}
              onClick={() => setMode('login')}
              type="button"
            >
              เข้าสู่ระบบ
            </button>
            <button
              className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
                mode === 'signup' ? 'bg-white font-semibold text-navy-700 shadow-sm' : 'text-navy-800'
              }`}
              onClick={() => setMode('signup')}
              type="button"
            >
              สมัครสมาชิก
            </button>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">อีเมล</Label>
              <Input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="teacher@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="password">รหัสผ่าน</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
            {info && <p className="text-sm text-green-700 bg-green-50 rounded-lg px-3 py-2">{info}</p>}

            <Button type="submit" className="w-full" size="lg" disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === 'login' ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}
            </Button>
          </form>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          ระบบจัดการคลังข้อสอบสำหรับติวเตอร์ · ข้อมูลของคุณถูกปกป้องด้วย Row Level Security
        </p>
      </div>
    </div>
  )
}
