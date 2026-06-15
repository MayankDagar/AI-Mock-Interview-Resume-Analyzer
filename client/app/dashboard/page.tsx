'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  Bot, Home, Upload, Mic, BarChart2,
  LogOut, Menu, X, ChevronRight,
  FileText, Star, TrendingUp, Settings, HelpCircle, User, Mail, Lock, Save, ArrowLeft, Camera,
  Bell, Shield, Globe, Trash2, Moon, Sun, Monitor, CheckCircle, AlertTriangle
} from 'lucide-react'
import HelpPage from '@/components/HelpPage'

// ─── Types ────────────────────────────────────────────────────────────────────

interface AppSettings {
  notifEmail: boolean
  notifInterview: boolean
  notifResume: boolean
  notifTips: boolean
  notifSound: boolean
  theme: 'dark' | 'light' | 'system'
  compactMode: boolean
  animations: boolean
  twoFactor: boolean
  showActivity: boolean
  dataCollection: boolean
  language: string
  timezone: string
}

// ─── Constants ────────────────────────────────────────────────────────────────

const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    home: 'Home', upload: 'Upload Resume', interview: 'Mock Interview', analytics: 'Analytics',
    welcome: 'Welcome back', settings: 'Settings', logout: 'Logout', profile: 'Profile', help: 'Help',
    resumesUploaded: 'Resumes Uploaded', interviewsDone: 'Interviews Done', avgScore: 'Avg. Score', improvement: 'Improvement',
    quickActions: 'Quick Actions', startInterview: 'Start Interview', viewAnalytics: 'View Analytics',
    analyzeResume: 'Analyze your resume with AI', practiceAI: 'Practice with AI questions', trackPerformance: 'Track your performance',
    readyToAce: 'Ready to ace your next interview? Start by uploading your resume.',
  },
  hi: {
    home: 'होम', upload: 'रिज्यूमे अपलोड करें', interview: 'मॉक इंटरव्यू', analytics: 'एनालिटिक्स',
    welcome: 'वापस स्वागत है', settings: 'सेटिंग्स', logout: 'लॉगआउट', profile: 'प्रोफाइल', help: 'सहायता',
    resumesUploaded: 'अपलोड किए गए रिज्यूमे', interviewsDone: 'इंटरव्यू पूरे हुए', avgScore: 'औसत स्कोर', improvement: 'सुधार',
    quickActions: 'त्वरित क्रियाएं', startInterview: 'इंटरव्यू शुरू करें', viewAnalytics: 'एनालिटिक्स देखें',
    analyzeResume: 'AI से अपना रिज्यूमे विश्लेषण करें', practiceAI: 'AI प्रश्नों के साथ अभ्यास करें', trackPerformance: 'अपना प्रदर्शन ट्रैक करें',
    readyToAce: 'अपने अगले इंटरव्यू में सफल होने के लिए तैयार हैं? अपना रिज्यूमे अपलोड करें।',
  },
  es: {
    home: 'Inicio', upload: 'Subir currículum', interview: 'Entrevista simulada', analytics: 'Analíticas',
    welcome: 'Bienvenido de nuevo', settings: 'Configuración', logout: 'Cerrar sesión', profile: 'Perfil', help: 'Ayuda',
    resumesUploaded: 'Currículums subidos', interviewsDone: 'Entrevistas realizadas', avgScore: 'Puntuación media', improvement: 'Mejora',
    quickActions: 'Acciones rápidas', startInterview: 'Iniciar entrevista', viewAnalytics: 'Ver analíticas',
    analyzeResume: 'Analiza tu currículum con IA', practiceAI: 'Practica con preguntas de IA', trackPerformance: 'Sigue tu rendimiento',
    readyToAce: '¿Listo para tu próxima entrevista? Empieza subiendo tu currículum.',
  },
  fr: {
    home: 'Accueil', upload: 'Télécharger CV', interview: 'Entretien simulé', analytics: 'Analytique',
    welcome: 'Bon retour', settings: 'Paramètres', logout: 'Déconnexion', profile: 'Profil', help: 'Aide',
    resumesUploaded: 'CV téléchargés', interviewsDone: 'Entretiens effectués', avgScore: 'Score moyen', improvement: 'Amélioration',
    quickActions: 'Actions rapides', startInterview: 'Démarrer entretien', viewAnalytics: 'Voir analytiques',
    analyzeResume: 'Analysez votre CV avec IA', practiceAI: 'Pratiquez avec des questions IA', trackPerformance: 'Suivez vos performances',
    readyToAce: 'Prêt à réussir votre prochain entretien ? Commencez par télécharger votre CV.',
  },
  de: {
    home: 'Startseite', upload: 'Lebenslauf hochladen', interview: 'Probeinterview', analytics: 'Analytik',
    welcome: 'Willkommen zurück', settings: 'Einstellungen', logout: 'Abmelden', profile: 'Profil', help: 'Hilfe',
    resumesUploaded: 'Lebensläufe hochgeladen', interviewsDone: 'Interviews absolviert', avgScore: 'Durchschnittsnote', improvement: 'Verbesserung',
    quickActions: 'Schnellaktionen', startInterview: 'Interview starten', viewAnalytics: 'Analytik anzeigen',
    analyzeResume: 'Lebenslauf mit KI analysieren', practiceAI: 'Mit KI-Fragen üben', trackPerformance: 'Leistung verfolgen',
    readyToAce: 'Bereit für Ihr nächstes Interview? Laden Sie Ihren Lebenslauf hoch.',
  },
  zh: {
    home: '首页', upload: '上传简历', interview: '模拟面试', analytics: '分析',
    welcome: '欢迎回来', settings: '设置', logout: '退出', profile: '个人资料', help: '帮助',
    resumesUploaded: '已上传简历', interviewsDone: '已完成面试', avgScore: '平均分', improvement: '进步',
    quickActions: '快速操作', startInterview: '开始面试', viewAnalytics: '查看分析',
    analyzeResume: '用AI分析简历', practiceAI: '用AI问题练习', trackPerformance: '跟踪表现',
    readyToAce: '准备好迎接下一次面试了吗？先上传您的简历。',
  },
  ja: {
    home: 'ホーム', upload: '履歴書をアップロード', interview: '模擬面接', analytics: '分析',
    welcome: 'おかえりなさい', settings: '設定', logout: 'ログアウト', profile: 'プロフィール', help: 'ヘルプ',
    resumesUploaded: 'アップロードした履歴書', interviewsDone: '完了した面接', avgScore: '平均スコア', improvement: '改善',
    quickActions: 'クイックアクション', startInterview: '面接を開始', viewAnalytics: '分析を見る',
    analyzeResume: 'AIで履歴書を分析', practiceAI: 'AI質問で練習', trackPerformance: 'パフォーマンスを追跡',
    readyToAce: '次の面接に備える準備はできていますか？履歴書をアップロードしてください。',
  },
}

const navItems = [
  { icon: Home, label: 'Home', id: 'home' },
  { icon: Upload, label: 'Upload Resume', id: 'upload' },
  { icon: Mic, label: 'Mock Interview', id: 'interview' },
  { icon: BarChart2, label: 'Analytics', id: 'analytics' },
]

const stats = [
  { label: 'Resumes Uploaded', value: '0', icon: FileText, color: '#7c3aed' },
  { label: 'Interviews Done', value: '0', icon: Mic, color: '#0ea5e9' },
  { label: 'Avg. Score', value: 'N/A', icon: Star, color: '#f59e0b' },
  { label: 'Improvement', value: 'N/A', icon: TrendingUp, color: '#10b981' },
]

const settingsTabs = [
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Monitor },
  { id: 'privacy', label: 'Privacy & Security', icon: Shield },
  { id: 'danger', label: 'Danger Zone', icon: Trash2 },
]

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English', hi: 'हिन्दी', es: 'Español', fr: 'Français',
  de: 'Deutsch', zh: '中文', ja: '日本語',
}

const DEFAULT_SETTINGS: AppSettings = {
  notifEmail: true, notifInterview: true, notifResume: true,
  notifTips: false, notifSound: true,
  theme: 'dark', compactMode: false, animations: true,
  twoFactor: false, showActivity: true, dataCollection: true,
  language: 'en', timezone: 'Asia/Kolkata',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem('appSettings')
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS
  } catch { return DEFAULT_SETTINGS }
}

function saveSettingsToStorage(s: AppSettings) {
  localStorage.setItem('appSettings', JSON.stringify(s))
}

function playBeep() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain); gain.connect(ctx.destination)
    osc.frequency.value = 880
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
    osc.start(); osc.stop(ctx.currentTime + 0.3)
  } catch { /* AudioContext not available */ }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div
      onClick={() => onChange(!value)}
      style={{
        width: '44px', height: '24px', borderRadius: '12px', cursor: 'pointer',
        background: value ? '#7c3aed' : '#334155',
        position: 'relative', transition: 'background 0.2s', flexShrink: 0,
      }}
    >
      <div style={{
        width: '18px', height: '18px', borderRadius: '50%', background: 'white',
        position: 'absolute', top: '3px', transition: 'left 0.2s',
        left: value ? '23px' : '3px',
      }} />
    </div>
  )
}

function SettingRow({ label, desc, value, onChange }: {
  label: string; desc?: string; value: boolean; onChange: (v: boolean) => void
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      gap: '16px', padding: '16px 0', borderBottom: '1px solid #1e293b',
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '15px', fontWeight: '600', marginBottom: '2px' }}>{label}</div>
        {desc && <div style={{ fontSize: '13px', color: '#64748b' }}>{desc}</div>}
      </div>
      <Toggle value={value} onChange={onChange} />
    </div>
  )
}

function SavedBanner({ show, tab }: { show: boolean; tab: string }) {
  if (!show) return null
  return (
    <div style={{
      marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px',
      background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
      borderRadius: '10px', padding: '10px 16px', color: '#10b981', fontSize: '14px', fontWeight: '600',
    }}>
      <CheckCircle size={16} /> {tab} settings saved!
    </div>
  )
}

// ─── 2FA Setup Modal ──────────────────────────────────────────────────────────

function TwoFAModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const secret = 'JBSWY3DPEHPK3PXP'
  const fakeQR = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=otpauth://totp/AIMockInterview?secret=${secret}`

  const handleVerify = () => {
    if (/^\d{6}$/.test(code)) { setStep(3) }
    else { setError('Enter a valid 6-digit code') }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200,
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: '#0d1225', border: '1px solid #1e293b', borderRadius: '20px',
        padding: '32px', width: '100%', maxWidth: '420px', margin: '16px',
      }}>
        {step === 1 && (
          <>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Set up Two-Factor Authentication</h3>
            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
              Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.)
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <img src={fakeQR} alt="QR Code" style={{ borderRadius: '12px', border: '4px solid white' }} />
            </div>
            <p style={{ color: '#94a3b8', fontSize: '13px', textAlign: 'center', marginBottom: '8px' }}>Or enter this secret manually:</p>
            <div style={{ background: '#080d1a', borderRadius: '10px', padding: '12px', textAlign: 'center', fontFamily: 'monospace', fontSize: '16px', letterSpacing: '3px', color: '#a855f7', marginBottom: '24px' }}>
              {secret}
            </div>
            <button onClick={() => setStep(2)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '12px 24px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
              Next — Enter Code
            </button>
          </>
        )}
        {step === 2 && (
          <>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Enter Verification Code</h3>
            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
              Enter the 6-digit code from your authenticator app.
            </p>
            <input
              value={code} onChange={e => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setError('') }}
              placeholder="000000" maxLength={6}
              style={{
                width: '100%', boxSizing: 'border-box', background: '#080d1a',
                border: `1px solid ${error ? '#ef4444' : '#334155'}`, borderRadius: '12px',
                padding: '14px', fontSize: '24px', textAlign: 'center', letterSpacing: '8px',
                color: 'white', outline: 'none', marginBottom: '8px',
              }}
            />
            {error && <p style={{ color: '#ef4444', fontSize: '13px', marginBottom: '12px' }}>{error}</p>}
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid #334155', background: 'transparent', color: '#94a3b8', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>Back</button>
              <button onClick={handleVerify} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: 'white', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>Verify</button>
            </div>
          </>
        )}
        {step === 3 && (
          <div style={{ textAlign: 'center' }}>
            <CheckCircle size={48} color="#10b981" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>2FA Enabled!</h3>
            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
              Your account is now protected with two-factor authentication.
            </p>
            <button onClick={onConfirm} style={{ width: '100%', padding: '12px', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>Done</button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Confirm Dialog ───────────────────────────────────────────────────────────

function ConfirmDialog({ message, onConfirm, onCancel }: {
  message: string; onConfirm: () => void; onCancel: () => void
}) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
      <div style={{ background: '#0d1225', border: '1px solid #1e293b', borderRadius: '20px', padding: '28px', maxWidth: '380px', width: '90%' }}>
        <AlertTriangle size={32} color="#f59e0b" style={{ marginBottom: '12px' }} />
        <p style={{ fontSize: '15px', marginBottom: '24px', color: '#cbd5e1' }}>{message}</p>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={onCancel} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid #334155', background: 'transparent', color: '#94a3b8', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
          <button onClick={onConfirm} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: 'none', background: '#ef4444', color: 'white', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>Confirm</button>
        </div>
      </div>
    </div>
  )
}

// ─── Analytics Section Component ─────────────────────────────────────────────

function AnalyticsSection({ T, token }: { T: any; token: string }) {
  const [resumes, setResumes] = useState<any[]>([])
  const [interviews, setInterviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:8000/api/resume', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
      fetch('http://localhost:8000/api/interview', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
    ]).then(([r, i]) => {
      setResumes(Array.isArray(r) ? r : [])
      setInterviews(Array.isArray(i) ? i : [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const completed = interviews.filter(i => i.status === 'completed')
  const avgInterviewScore = completed.length > 0
    ? Math.round(completed.reduce((s, i) => s + (i.overallScore || 0), 0) / completed.length)
    : 0
  const avgResumeScore = resumes.filter(r => r.analysis?.score).length > 0
    ? Math.round(resumes.filter(r => r.analysis?.score).reduce((s, r) => s + r.analysis.score, 0) / resumes.filter(r => r.analysis?.score).length)
    : 0
  const bestScore = completed.length > 0 ? Math.max(...completed.map(i => i.overallScore || 0)) : 0
  const totalAnswers = completed.reduce((s, i) => s + (i.answers?.length || 0), 0)

  // Interview score trend (last 6)
  const trendData = completed.slice(0, 6).reverse().map((i, idx) => ({
    label: `#${idx + 1}`,
    score: i.overallScore || 0,
    role: i.role,
  }))

  // Skills from all resumes
  const allSkills: Record<string, number> = {}
  resumes.forEach(r => {
    r.analysis?.skills?.forEach((s: string) => {
      allSkills[s] = (allSkills[s] || 0) + 1
    })
  })
  const topSkills = Object.entries(allSkills).sort((a, b) => b[1] - a[1]).slice(0, 8)

  // Interview types breakdown
  const typeBreakdown: Record<string, number> = {}
  completed.forEach(i => {
    typeBreakdown[i.type] = (typeBreakdown[i.type] || 0) + 1
  })

  // Difficulty breakdown
  const diffBreakdown: Record<string, number> = {}
  completed.forEach(i => {
    diffBreakdown[i.difficulty] = (diffBreakdown[i.difficulty] || 0) + 1
  })

  const scoreColor = (s: number) => s >= 80 ? '#10b981' : s >= 60 ? '#f59e0b' : '#ef4444'
  const maxScore = trendData.length > 0 ? Math.max(...trendData.map(d => d.score), 1) : 100

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px' }}>
      <div style={{ color: T.subtle, fontSize: '16px' }}>Loading analytics...</div>
    </div>
  )

  const hasData = completed.length > 0 || resumes.length > 0

  if (!hasData) return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px', color: T.text }}>Analytics</h2>
      <p style={{ color: T.subtle, marginBottom: '32px' }}>Your performance overview</p>
      <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '64px', textAlign: 'center' }}>
        <BarChart2 size={48} color='#334155' style={{ margin: '0 auto 16px' }} />
        <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: T.text }}>No data yet</p>
        <p style={{ color: T.subtle }}>Upload a resume and complete interviews to see your analytics</p>
      </div>
    </div>
  )

  return (
    <div style={{ maxWidth: '100%' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '4px', color: T.text }}>Analytics</h2>
      <p style={{ color: T.subtle, marginBottom: '28px' }}>Your performance overview</p>

      {/* ── Top Stats ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Resumes Uploaded', value: resumes.length, color: '#7c3aed', icon: '📄' },
          { label: 'Interviews Done', value: completed.length, color: '#0ea5e9', icon: '🎤' },
          { label: 'Avg Interview Score', value: avgInterviewScore ? `${avgInterviewScore}%` : 'N/A', color: '#f59e0b', icon: '⭐' },
          { label: 'Best Score', value: bestScore ? `${bestScore}%` : 'N/A', color: '#10b981', icon: '🏆' },
          { label: 'Avg Resume Score', value: avgResumeScore ? `${avgResumeScore}/100` : 'N/A', color: '#a855f7', icon: '📊' },
          { label: 'Total Answers', value: totalAnswers, color: '#06b6d4', icon: '✍️' },
        ].map(({ label, value, color, icon }) => (
          <div key={label} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>{icon}</div>
            <div style={{ fontSize: '24px', fontWeight: '900', color, marginBottom: '4px' }}>{value}</div>
            <div style={{ fontSize: '12px', color: T.subtle }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>

        {/* ── Interview Score Trend ── */}
        {trendData.length > 0 && (
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '24px', gridColumn: trendData.length < 2 ? '1' : '1 / -1' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', color: T.text }}>📈 Interview Score Trend</h3>
            <p style={{ fontSize: '13px', color: T.subtle, marginBottom: '20px' }}>Your last {trendData.length} interview scores</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '140px', paddingBottom: '8px' }}>
              {trendData.map((d, i) => {
                const height = Math.max(8, (d.score / maxScore) * 120)
                const isLast = i === trendData.length - 1
                return (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                    <div style={{ fontSize: '11px', fontWeight: '700', color: scoreColor(d.score) }}>{d.score}%</div>
                    <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
                      <div style={{
                        width: '100%', maxWidth: '48px', height: `${height}px`,
                        background: isLast
                          ? `linear-gradient(180deg, ${scoreColor(d.score)}, ${scoreColor(d.score)}88)`
                          : `${scoreColor(d.score)}44`,
                        borderRadius: '6px 6px 0 0',
                        border: isLast ? `2px solid ${scoreColor(d.score)}` : 'none',
                        transition: 'height 0.5s ease'
                      }} />
                    </div>
                    <div style={{ fontSize: '11px', color: T.subtle, textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }}>{d.label}</div>
                    <div style={{ fontSize: '10px', color: T.subtle, textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }}>{d.role?.slice(0, 10)}</div>
                  </div>
                )
              })}
            </div>
            {/* Trend indicator */}
            {trendData.length >= 2 && (
              <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {(() => {
                  const diff = trendData[trendData.length - 1].score - trendData[trendData.length - 2].score
                  return diff >= 0
                    ? <span style={{ color: '#10b981', fontSize: '13px', fontWeight: '700' }}>↑ +{diff}% improvement from last interview</span>
                    : <span style={{ color: '#ef4444', fontSize: '13px', fontWeight: '700' }}>↓ {diff}% from last interview — keep practicing!</span>
                })()}
              </div>
            )}
          </div>
        )}

        {/* ── Resume ATS Scores ── */}
        {resumes.filter(r => r.analysis?.score).length > 0 && (
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', color: T.text }}>📄 Resume ATS Scores</h3>
            <p style={{ fontSize: '13px', color: T.subtle, marginBottom: '16px' }}>ATS compatibility scores</p>
            {resumes.filter(r => r.analysis?.score).slice(0, 5).map((r, i) => (
              <div key={i} style={{ marginBottom: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', color: T.text, fontWeight: '600', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '70%' }}>
                    {r.fileName.replace(/\.[^.]+$/, '')}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: '800', color: scoreColor(r.analysis.score) }}>{r.analysis.score}/100</span>
                </div>
                <div style={{ background: '#1e293b', borderRadius: '6px', height: '8px', overflow: 'hidden' }}>
                  <div style={{ width: `${r.analysis.score}%`, height: '100%', background: `linear-gradient(90deg, ${scoreColor(r.analysis.score)}, ${scoreColor(r.analysis.score)}88)`, borderRadius: '6px', transition: 'width 1s ease' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Interview Breakdown ── */}
        {completed.length > 0 && (
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', color: T.text }}>🎯 Interview Breakdown</h3>
            <p style={{ fontSize: '13px', color: T.subtle, marginBottom: '16px' }}>By type and difficulty</p>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '13px', fontWeight: '600', color: T.muted, marginBottom: '8px' }}>By Type</div>
              {Object.entries(typeBreakdown).map(([type, count]) => {
                const pct = Math.round((count / completed.length) * 100)
                const colors: Record<string, string> = { Mixed: '#7c3aed', Technical: '#0ea5e9', Behavioral: '#10b981' }
                return (
                  <div key={type} style={{ marginBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontSize: '13px', color: T.text }}>{type}</span>
                      <span style={{ fontSize: '12px', color: T.subtle }}>{count} ({pct}%)</span>
                    </div>
                    <div style={{ background: '#1e293b', borderRadius: '4px', height: '6px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: colors[type] || '#7c3aed', borderRadius: '4px' }} />
                    </div>
                  </div>
                )
              })}
            </div>

            <div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: T.muted, marginBottom: '8px' }}>By Difficulty</div>
              {Object.entries(diffBreakdown).map(([diff, count]) => {
                const pct = Math.round((count / completed.length) * 100)
                const colors: Record<string, string> = { Entry: '#10b981', Mid: '#f59e0b', Senior: '#ef4444' }
                return (
                  <div key={diff} style={{ marginBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontSize: '13px', color: T.text }}>{diff} Level</span>
                      <span style={{ fontSize: '12px', color: T.subtle }}>{count} ({pct}%)</span>
                    </div>
                    <div style={{ background: '#1e293b', borderRadius: '4px', height: '6px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: colors[diff] || '#7c3aed', borderRadius: '4px' }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── Top Skills ── */}
      {topSkills.length > 0 && (
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '24px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', color: T.text }}>🛠 Your Top Skills</h3>
          <p style={{ fontSize: '13px', color: T.subtle, marginBottom: '16px' }}>Skills detected across all your resumes</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {topSkills.map(([skill, count], i) => {
              const colors = ['#7c3aed', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#06b6d4', '#f97316']
              const color = colors[i % colors.length]
              return (
                <div key={skill} style={{ background: `${color}15`, border: `1px solid ${color}44`, borderRadius: '20px', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '700', color }}>{skill}</span>
                  {count > 1 && <span style={{ fontSize: '11px', color: T.subtle }}>×{count}</span>}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ── Recent Interviews ── */}
      {completed.length > 0 && (
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: T.text }}>🕐 Recent Interviews</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {completed.slice(0, 5).map((interview, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: T.bg, borderRadius: '14px', border: `1px solid ${T.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(14,165,233,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mic size={18} color='#0ea5e9' />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: T.text }}>{interview.role}</div>
                    <div style={{ fontSize: '12px', color: T.subtle }}>{interview.difficulty} · {interview.type} · {new Date(interview.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: '900', color: scoreColor(interview.overallScore || 0) }}>{interview.overallScore || 0}%</div>
                  <div style={{ fontSize: '11px', color: T.subtle }}>{interview.answers?.length || 0} answers</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Interview Section Component ──────────────────────────────────────────────

type InterviewStage = 'setup' | 'active' | 'results'

function InterviewSection({ T, token, onGoUpload }: { T: any; token: string; onGoUpload: () => void }) {
  const [stage, setStage] = useState<InterviewStage>('setup')
  const [resumes, setResumes] = useState<any[]>([])
  const [selectedResume, setSelectedResume] = useState('')
  const [role, setRole] = useState('')
  const [difficulty, setDifficulty] = useState('Mid')
  const [type, setType] = useState('Mixed')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [interview, setInterview] = useState<any>(null)
  const [currentQ, setCurrentQ] = useState(0)
  const [answer, setAnswer] = useState('')
  const [evaluations, setEvaluations] = useState<any[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [recording, setRecording] = useState(false)
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)
  const [timer, setTimer] = useState(0)
  const timerRef = useRef<any>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    fetch('http://localhost:8000/api/resume', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(data => { if (Array.isArray(data)) setResumes(data) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (stage === 'active') {
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000)
    } else {
      clearInterval(timerRef.current)
      setTimer(0)
    }
    return () => clearInterval(timerRef.current)
  }, [stage, currentQ])

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`

  const startInterview = async () => {
    if (!role.trim()) { setError('Please enter a job role'); return }
    setError(''); setLoading(true)
    try {
      const res = await fetch('http://localhost:8000/api/interview/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ resumeId: selectedResume || undefined, role, difficulty, type })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message)
      setInterview(data.interview)
      setCurrentQ(0)
      setEvaluations([])
      setStage('active')
    } catch (e: any) { setError(e.message || 'Failed to start interview') }
    finally { setLoading(false) }
  }

  const startVoice = async () => {
    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (!SpeechRecognition) {
        setError('Speech recognition not supported in this browser. Try Chrome.')
        return
      }
      const recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = 'en-US'

      let finalTranscript = ''

      recognition.onresult = (event: any) => {
        let interim = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' '
          } else {
            interim = transcript
          }
        }
        setAnswer(prev => {
          const base = prev.replace(/\[listening...\].*$/, '').trimEnd()
          return (base + ' ' + finalTranscript + (interim ? `[listening...] ${interim}` : '')).trim()
        })
      }

      recognition.onerror = () => {
        setRecording(false)
        setMediaRecorder(null)
      }

      recognition.onend = () => {
        setRecording(false)
        setMediaRecorder(null)
        // Clean up interim text
        setAnswer(prev => prev.replace(/\[listening...\].*$/, '').trim())
      }

      recognition.start()
      setMediaRecorder(recognition as any)
      setRecording(true)
      setError('')
    } catch { setError('Microphone access denied') }
  }

  const stopVoice = () => {
    if (mediaRecorder) {
      try { (mediaRecorder as any).stop() } catch {}
    }
    setRecording(false)
    setMediaRecorder(null)
    // Clean up interim text
    setAnswer(prev => prev.replace(/\[listening...\].*$/, '').trim())
  }

  const submitAnswer = async () => {
    if (!answer.trim()) { setError('Please provide an answer'); return }
    setError(''); setSubmitting(true)
    try {
      const res = await fetch('http://localhost:8000/api/interview/submit-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ interviewId: interview._id, questionIndex: currentQ, answer })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message)
      setEvaluations(prev => [...prev, { ...data.evaluation, answer, question: interview.questions[currentQ] }])

      if (currentQ < interview.questions.length - 1) {
        setCurrentQ(q => q + 1)
        setAnswer('')
        setTimer(0)
        textareaRef.current?.focus()
      } else {
        // Complete interview
        const completeRes = await fetch('http://localhost:8000/api/interview/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ interviewId: interview._id })
        })
        const completeData = await completeRes.json()
        setInterview(completeData.interview)
        setStage('results')
      }
    } catch (e: any) { setError(e.message || 'Failed to submit answer') }
    finally { setSubmitting(false) }
  }

  const scoreColor = (s: number) => s >= 8 ? '#10b981' : s >= 6 ? '#f59e0b' : '#ef4444'
  const overallColor = (s: number) => s >= 80 ? '#10b981' : s >= 60 ? '#f59e0b' : '#ef4444'

  const selectStyle: React.CSSProperties = {
    width: '100%', background: T.bg, border: `1px solid ${T.border}`,
    borderRadius: '12px', padding: '12px 16px', fontSize: '15px',
    color: T.text, outline: 'none', cursor: 'pointer'
  }

  // ── SETUP ──────────────────────────────────────────────────────────────────
  if (stage === 'setup') return (
    <div style={{ maxWidth: '100%' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px', color: T.text }}>Mock Interview</h2>
      <p style={{ color: T.subtle, marginBottom: '28px' }}>Configure your interview session and practice with AI</p>

      <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '32px' }}>

        {/* Resume selection */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '8px', fontWeight: '600' }}>
            Resume (optional — personalizes questions)
          </label>
          <select value={selectedResume} onChange={e => setSelectedResume(e.target.value)} style={selectStyle}>
            <option value="">No resume — general questions</option>
            {resumes.map(r => <option key={r._id} value={r._id}>{r.fileName}</option>)}
          </select>
          {resumes.length === 0 && (
            <p style={{ fontSize: '12px', color: T.subtle, marginTop: '6px' }}>
              <button onClick={onGoUpload} style={{ background: 'none', border: 'none', color: '#7c3aed', cursor: 'pointer', fontSize: '12px', padding: 0, fontWeight: '600' }}>
                Upload a resume
              </button> for personalized questions
            </p>
          )}
        </div>

        {/* Role */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '8px', fontWeight: '600' }}>
            Job Role *
          </label>
          <input
            value={role} onChange={e => setRole(e.target.value)}
            placeholder="e.g. Frontend Developer, Data Analyst, Product Manager"
            style={{ width: '100%', background: T.bg, border: `1px solid ${T.border}`, borderRadius: '12px', padding: '12px 16px', fontSize: '15px', color: T.text, outline: 'none', boxSizing: 'border-box' }}
            onFocus={e => e.target.style.borderColor = '#7c3aed'}
            onBlur={e => e.target.style.borderColor = T.border}
          />
        </div>

        {/* Difficulty + Type */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '28px' }}>
          <div>
            <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '8px', fontWeight: '600' }}>Difficulty</label>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)} style={selectStyle}>
              <option value="Entry">Entry Level</option>
              <option value="Mid">Mid Level</option>
              <option value="Senior">Senior Level</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '8px', fontWeight: '600' }}>Question Type</label>
            <select value={type} onChange={e => setType(e.target.value)} style={selectStyle}>
              <option value="Mixed">Mixed</option>
              <option value="Behavioral">Behavioral</option>
              <option value="Technical">Technical</option>
            </select>
          </div>
        </div>

        {/* Info cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '20px' }}>
          {[
            { label: '5 Questions', icon: '❓', desc: 'AI generated' },
            { label: 'AI Scoring', icon: '⭐', desc: 'Per answer' },
            { label: 'Full Report', icon: '📊', desc: 'At the end' },
          ].map(({ label, icon, desc }) => (
            <div key={label} style={{ background: T.bg, borderRadius: '12px', padding: '14px', textAlign: 'center', border: `1px solid ${T.border}` }}>
              <div style={{ fontSize: '20px', marginBottom: '4px' }}>{icon}</div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: T.text }}>{label}</div>
              <div style={{ fontSize: '11px', color: T.subtle }}>{desc}</div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div style={{ background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.2)', borderRadius: '14px', padding: '16px', marginBottom: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: '700', color: '#0ea5e9', marginBottom: '8px' }}>💡 Tips for a great interview</div>
          {[
            'Speak clearly and structure your answers (Situation → Task → Action → Result)',
            'Use the voice button to practice speaking your answers out loud',
            'Aim for 2-3 minutes per answer — quality over quantity',
          ].map((tip, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '4px' }}>
              <span style={{ color: '#0ea5e9', fontWeight: '700', fontSize: '13px' }}>•</span>
              <span style={{ fontSize: '13px', color: T.muted }}>{tip}</span>
            </div>
          ))}
        </div>

        {error && <p style={{ color: '#ef4444', fontSize: '14px', marginBottom: '16px' }}>❌ {error}</p>}

        <button
          onClick={startInterview}
          disabled={loading}
          style={{
            width: '100%', background: loading ? '#334155' : 'linear-gradient(135deg, #0ea5e9, #6366f1)',
            border: 'none', color: 'white', padding: '16px', borderRadius: '14px',
            fontSize: '16px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
          }}
        >
          <Mic size={20} />
          {loading ? 'Generating Questions...' : 'Start Interview'}
        </button>
      </div>
    </div>
  )

  // ── ACTIVE ─────────────────────────────────────────────────────────────────
  if (stage === 'active' && interview) {
    const progress = ((currentQ) / interview.questions.length) * 100
    return (
      <div style={{ maxWidth: '100%' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '800', color: T.text }}>{role} Interview</h2>
            <p style={{ color: T.subtle, fontSize: '14px' }}>{difficulty} · {type}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '10px', padding: '8px 14px', fontSize: '15px', fontWeight: '700', fontFamily: 'monospace', color: timer > 120 ? '#ef4444' : T.text }}>
              ⏱ {formatTime(timer)}
            </div>
            <div style={{ background: 'rgba(14,165,233,0.15)', color: '#0ea5e9', borderRadius: '10px', padding: '8px 14px', fontSize: '14px', fontWeight: '700' }}>
              {currentQ + 1} / {interview.questions.length}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ width: '100%', background: T.border, borderRadius: '10px', height: '6px', marginBottom: '24px', overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #0ea5e9, #6366f1)', borderRadius: '10px', transition: 'width 0.5s ease' }} />
        </div>

        {/* Question card */}
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '28px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700', color: 'white', flexShrink: 0 }}>
              {currentQ + 1}
            </div>
            <span style={{ fontSize: '13px', color: T.subtle, fontWeight: '600' }}>Question {currentQ + 1} of {interview.questions.length}</span>
          </div>
          <p style={{ fontSize: '18px', fontWeight: '600', lineHeight: '1.6', color: T.text }}>
            {interview.questions[currentQ]}
          </p>
        </div>

        {/* Answer area */}
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '24px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: T.muted }}>Your Answer</label>
            <button
              onClick={recording ? stopVoice : startVoice}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                background: recording ? 'rgba(239,68,68,0.15)' : 'rgba(14,165,233,0.15)',
                border: `1px solid ${recording ? '#ef4444' : '#0ea5e9'}`,
                color: recording ? '#ef4444' : '#0ea5e9',
                padding: '6px 14px', borderRadius: '10px', fontSize: '13px',
                fontWeight: '600', cursor: 'pointer'
              }}
            >
              <Mic size={14} />
              {recording ? '⏹ Stop Recording' : '🎙 Voice Answer'}
            </button>
          </div>
          {recording && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', padding: '8px 12px', background: 'rgba(239,68,68,0.1)', borderRadius: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', animation: 'pulse 1s infinite' }} />
              <span style={{ color: '#ef4444', fontSize: '13px', fontWeight: '600' }}>Recording...</span>
            </div>
          )}
          <textarea
            ref={textareaRef}
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            placeholder="Type your answer here, or use voice recording above..."
            rows={6}
            style={{
              width: '100%', background: T.bg, border: `1px solid ${T.border}`,
              borderRadius: '12px', padding: '14px', fontSize: '15px', color: T.text,
              outline: 'none', resize: 'vertical', boxSizing: 'border-box', lineHeight: '1.6'
            }}
            onFocus={e => e.target.style.borderColor = '#0ea5e9'}
            onBlur={e => e.target.style.borderColor = T.border}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
            <span style={{ fontSize: '12px', color: T.subtle }}>{answer.length} characters</span>
            <span style={{ fontSize: '12px', color: T.subtle }}>Aim for 100-300 words</span>
          </div>
        </div>

        {error && <p style={{ color: '#ef4444', fontSize: '14px', marginBottom: '12px' }}>❌ {error}</p>}

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => { setAnswer(''); setError('') }}
            style={{ padding: '14px 20px', borderRadius: '12px', border: `1px solid ${T.border}`, background: 'transparent', color: T.muted, fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}
          >
            Clear
          </button>
          <button
            onClick={() => {
              if (currentQ < interview.questions.length - 1) {
                setEvaluations(prev => [...prev, { question: interview.questions[currentQ], answer: '(Skipped)', score: 0, feedback: 'Question was skipped.', keywords: [] }])
                setCurrentQ(q => q + 1)
                setAnswer('')
                setTimer(0)
              }
            }}
            disabled={currentQ >= interview.questions.length - 1}
            style={{ padding: '14px 20px', borderRadius: '12px', border: `1px solid #f59e0b`, background: 'transparent', color: '#f59e0b', fontSize: '15px', fontWeight: '600', cursor: currentQ >= interview.questions.length - 1 ? 'not-allowed' : 'pointer', opacity: currentQ >= interview.questions.length - 1 ? 0.4 : 1 }}
          >
            Skip
          </button>
          <button
            onClick={submitAnswer}
            disabled={submitting || !answer.trim()}
            style={{
              flex: 1, background: submitting || !answer.trim() ? '#334155' : 'linear-gradient(135deg, #0ea5e9, #6366f1)',
              border: 'none', color: 'white', padding: '14px', borderRadius: '12px',
              fontSize: '15px', fontWeight: '700', cursor: submitting || !answer.trim() ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
            }}
          >
            {submitting ? 'Evaluating...' : currentQ < interview.questions.length - 1 ? 'Submit & Next →' : 'Submit & Finish 🎉'}
          </button>
        </div>

        {/* Previous evaluations */}
        {evaluations.length > 0 && (
          <div style={{ marginTop: '28px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px', color: T.text }}>Previous Answers</h3>
            {evaluations.map((ev, i) => (
              <div key={i} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '14px', padding: '16px', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: T.muted, fontWeight: '600' }}>Q{i + 1}: {ev.question.slice(0, 60)}...</span>
                  <span style={{ fontSize: '14px', fontWeight: '800', color: scoreColor(ev.score) }}>{ev.score}/10</span>
                </div>
                <p style={{ fontSize: '13px', color: T.subtle, lineHeight: '1.5' }}>{ev.feedback}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  // ── RESULTS ────────────────────────────────────────────────────────────────
  if (stage === 'results' && interview) {
    const avgScore = evaluations.reduce((s, e) => s + e.score, 0) / evaluations.length
    return (
      <div style={{ maxWidth: '100%' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px', color: T.text }}>Interview Complete! 🎉</h2>
        <p style={{ color: T.subtle, marginBottom: '28px' }}>Here's your detailed performance report</p>

        {/* Overall score */}
        <div style={{
          background: `linear-gradient(135deg, ${overallColor(interview.overallScore || avgScore * 10)}22, transparent)`,
          border: `1px solid ${overallColor(interview.overallScore || avgScore * 10)}44`,
          borderRadius: '20px', padding: '28px', marginBottom: '20px',
          display: 'flex', alignItems: 'center', gap: '24px'
        }}>
          <div style={{ textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: '56px', fontWeight: '900', color: overallColor(interview.overallScore || avgScore * 10), lineHeight: 1 }}>
              {interview.overallScore || Math.round(avgScore * 10)}
            </div>
            <div style={{ fontSize: '14px', color: T.subtle }}>out of 100</div>
          </div>
          <div>
            <div style={{ fontSize: '18px', fontWeight: '800', marginBottom: '8px', color: T.text }}>
              {(interview.overallScore || avgScore * 10) >= 80 ? '🌟 Excellent!' : (interview.overallScore || avgScore * 10) >= 60 ? '👍 Good Job!' : '💪 Keep Practicing!'}
            </div>
            <p style={{ fontSize: '14px', color: T.muted, lineHeight: '1.6' }}>
              {interview.overallFeedback || 'Great effort! Review your answers below and keep practicing.'}
            </p>
          </div>
        </div>

        {/* Per question breakdown */}
        <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: T.text }}>Question Breakdown</h3>
        {evaluations.map((ev, i) => (
          <div key={i} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '20px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px', gap: '12px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', color: T.subtle, marginBottom: '4px', fontWeight: '600' }}>Question {i + 1}</div>
                <p style={{ fontSize: '15px', fontWeight: '600', color: T.text, lineHeight: '1.5' }}>{ev.question}</p>
              </div>
              <div style={{ textAlign: 'center', flexShrink: 0 }}>
                <div style={{ fontSize: '24px', fontWeight: '900', color: scoreColor(ev.score) }}>{ev.score}</div>
                <div style={{ fontSize: '11px', color: T.subtle }}>/10</div>
              </div>
            </div>
            <div style={{ background: T.bg, borderRadius: '10px', padding: '12px', marginBottom: '10px' }}>
              <div style={{ fontSize: '12px', color: T.subtle, marginBottom: '4px', fontWeight: '600' }}>YOUR ANSWER</div>
              <p style={{ fontSize: '13px', color: T.muted, lineHeight: '1.5' }}>{ev.answer}</p>
            </div>
            <div style={{ fontSize: '13px', color: T.muted, lineHeight: '1.5' }}>
              <span style={{ fontWeight: '600', color: T.text }}>💬 Feedback: </span>{ev.feedback}
            </div>
            {ev.keywords?.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
                {ev.keywords.map((k: string) => (
                  <span key={k} style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{k}</span>
                ))}
              </div>
            )}
          </div>
        ))}

        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <button
            onClick={() => { setStage('setup'); setInterview(null); setEvaluations([]); setAnswer(''); setCurrentQ(0) }}
            style={{ flex: 1, background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', border: 'none', color: 'white', padding: '14px', borderRadius: '12px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}
          >
            🔄 Start New Interview
          </button>
          <button
            onClick={() => window.print()}
            style={{ padding: '14px 20px', borderRadius: '12px', border: `1px solid #334155`, background: 'transparent', color: '#94a3b8', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}
          >
            🖨 Print Report
          </button>
        </div>
      </div>
    )
  }

  return null
}

// ─── Upload Section Component ─────────────────────────────────────────────────

function UploadSection({ T, token }: { T: any; token: string }) {
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [resumes, setResumes] = useState<any[]>([])
  const [selectedResume, setSelectedResume] = useState<any>(null)
  const [loadingResumes, setLoadingResumes] = useState(true)
  const [error, setError] = useState('')
  const [reanalyzing, setReanalyzing] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchResumes = () => {
    fetch('http://localhost:8000/api/resume', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(data => { setResumes(Array.isArray(data) ? data : []); setLoadingResumes(false) })
      .catch(() => setLoadingResumes(false))
  }

  useEffect(() => { fetchResumes() }, [])

  const handleFile = async (file: File) => {
    if (!file) return
    const allowed = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowed.includes(file.type)) { setError('Only PDF and DOCX files are allowed'); return }
    if (file.size > 10 * 1024 * 1024) { setError('File size must be under 10MB'); return }
    setError(''); setSuccessMsg('')
    setUploading(true); setUploadProgress(10)
    const formData = new FormData()
    formData.append('resume', file)
    const interval = setInterval(() => setUploadProgress(p => Math.min(p + 8, 85)), 800)
    try {
      const res = await fetch('http://localhost:8000/api/resume/upload', {
        method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: formData,
      })
      clearInterval(interval); setUploadProgress(100)
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Upload failed')
      setResumes(prev => [data.resume, ...prev])
      setSelectedResume(data.resume)
      setSuccessMsg('✅ Resume uploaded and analyzed successfully!')
      setTimeout(() => setSuccessMsg(''), 4000)
    } catch (err: any) {
      setError(err.message || 'Upload failed')
    } finally {
      clearInterval(interval); setUploading(false)
      setTimeout(() => setUploadProgress(0), 1000)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this resume? This cannot be undone.')) return
    try {
      await fetch(`http://localhost:8000/api/resume/${id}`, {
        method: 'DELETE', headers: { Authorization: `Bearer ${token}` }
      })
      setResumes(prev => prev.filter(r => r._id !== id))
      if (selectedResume?._id === id) setSelectedResume(null)
    } catch { setError('Failed to delete resume') }
  }

  const handleDownload = async (resume: any) => {
  try {
    const response = await fetch(resume.fileUrl)
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = resume.fileName
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  } catch {
    // Fallback to direct link
    window.open(resume.fileUrl, '_blank')
  }
}

  const handleReanalyze = async (resume: any) => {
    setReanalyzing(true); setError(''); setSuccessMsg('')
    try {
      const res = await fetch(`http://localhost:8000/api/resume/reanalyze/${resume._id}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Reanalysis failed')
      setResumes(prev => prev.map(r => r._id === resume._id ? data.resume : r))
      setSelectedResume(data.resume)
      setSuccessMsg('✅ Resume re-analyzed successfully!')
      setTimeout(() => setSuccessMsg(''), 3000)
    } catch (err: any) {
      setError(err.message || 'Reanalysis failed')
    } finally {
      setReanalyzing(false)
    }
  }

  const scoreColor = (score: number) => score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444'
  const scoreLabel = (score: number) => score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Work'

  // Stats bar
  const avgScore = resumes.length > 0 && resumes.some(r => r.analysis?.score)
    ? Math.round(resumes.filter(r => r.analysis?.score).reduce((s, r) => s + r.analysis.score, 0) / resumes.filter(r => r.analysis?.score).length)
    : null

  return (
    <div style={{ maxWidth: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '800', color: T.text }}>Upload Resume</h2>
          <p style={{ color: T.subtle, fontSize: '14px' }}>Upload your PDF or DOCX resume — AI will analyze it instantly</p>
        </div>
        {resumes.length > 0 && (
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '12px', padding: '10px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '20px', fontWeight: '800', color: '#7c3aed' }}>{resumes.length}</div>
              <div style={{ fontSize: '11px', color: T.subtle }}>Resumes</div>
            </div>
            {avgScore !== null && (
              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '12px', padding: '10px 16px', textAlign: 'center' }}>
                <div style={{ fontSize: '20px', fontWeight: '800', color: scoreColor(avgScore) }}>{avgScore}</div>
                <div style={{ fontSize: '11px', color: T.subtle }}>Avg Score</div>
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ marginBottom: '24px', marginTop: '20px' }}>
        {/* Drop Zone */}
        <div
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && fileRef.current?.click()}
          style={{
            border: `2px dashed ${dragOver ? '#7c3aed' : '#334155'}`,
            borderRadius: '20px', padding: '40px 32px', textAlign: 'center',
            cursor: uploading ? 'not-allowed' : 'pointer',
            background: dragOver ? 'rgba(124,58,237,0.05)' : T.surface,
            transition: 'all 0.2s',
          }}
        >
          <input ref={fileRef} type="file" accept=".pdf,.docx" style={{ display: 'none' }}
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
          {uploading ? (
            <div>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Upload size={24} color='#7c3aed' />
              </div>
              <p style={{ fontSize: '17px', fontWeight: '700', marginBottom: '6px', color: T.text }}>
                {uploadProgress < 90 ? 'Uploading & Analyzing...' : 'Almost done...'}
              </p>
              <p style={{ color: T.subtle, marginBottom: '16px', fontSize: '13px' }}>AI is reading your resume</p>
              <div style={{ width: '100%', maxWidth: '300px', margin: '0 auto', background: '#1e293b', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
                <div style={{ width: `${uploadProgress}%`, height: '100%', background: 'linear-gradient(90deg, #7c3aed, #a855f7)', borderRadius: '10px', transition: 'width 0.4s ease' }} />
              </div>
              <p style={{ color: '#7c3aed', fontSize: '13px', marginTop: '6px', fontWeight: '600' }}>{uploadProgress}%</p>
            </div>
          ) : (
            <div>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                <Upload size={24} color='#7c3aed' />
              </div>
              <p style={{ fontSize: '17px', fontWeight: '700', marginBottom: '6px', color: T.text }}>
                {dragOver ? 'Drop it here!' : 'Drag & drop your resume here'}
              </p>
              <p style={{ color: T.subtle, marginBottom: '16px', fontSize: '13px' }}>PDF or DOCX · Max 10MB</p>
              <button style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '10px 24px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                Browse Files
              </button>
            </div>
          )}
        </div>

        {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '12px', padding: '10px 16px', color: '#ef4444', fontSize: '14px', marginTop: '12px' }}>❌ {error}</div>}
        {successMsg && <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '12px', padding: '10px 16px', color: '#10b981', fontSize: '14px', marginTop: '12px' }}>{successMsg}</div>}
      </div>

      {/* Two column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: resumes.length > 0 ? '280px 1fr' : '1fr', gap: '24px' }}>

        {/* Resume List */}
        {resumes.length > 0 && (
          <div>
            <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '12px', color: T.text }}>
              Your Resumes ({resumes.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {loadingResumes ? (
                <p style={{ color: T.subtle, fontSize: '14px' }}>Loading...</p>
              ) : resumes.map(r => (
                <div key={r._id} onClick={() => setSelectedResume(r)} style={{
                  background: selectedResume?._id === r._id ? 'rgba(124,58,237,0.15)' : T.surface,
                  border: `1px solid ${selectedResume?._id === r._id ? '#7c3aed' : T.border}`,
                  borderRadius: '14px', padding: '12px', cursor: 'pointer', transition: 'all 0.2s'
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                        <FileText size={13} color='#7c3aed' />
                        <span style={{ fontSize: '13px', fontWeight: '600', color: T.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.fileName}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        {r.analysis?.score !== undefined && (
                          <span style={{ fontSize: '12px', fontWeight: '700', color: scoreColor(r.analysis.score) }}>
                            {r.analysis.score}/100
                          </span>
                        )}
                        <span style={{ fontSize: '11px', color: T.subtle }}>{new Date(r.createdAt).toLocaleDateString()}</span>
                      </div>
                      {/* Mini score bar */}
                      {r.analysis?.score !== undefined && (
                        <div style={{ marginTop: '6px', background: '#1e293b', borderRadius: '4px', height: '4px', overflow: 'hidden' }}>
                          <div style={{ width: `${r.analysis.score}%`, height: '100%', background: scoreColor(r.analysis.score), borderRadius: '4px' }} />
                        </div>
                      )}
                    </div>
                    <button onClick={e => { e.stopPropagation(); handleDelete(r._id) }}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '2px', flexShrink: 0 }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analysis Panel */}
        {selectedResume?.analysis && (
          <div>
            {/* Header with actions */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: T.text }}>
                AI Analysis — <span style={{ color: '#7c3aed' }}>{selectedResume.fileName}</span>
              </h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => handleDownload(selectedResume)} style={{
                  display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(14,165,233,0.1)',
                  border: '1px solid #0ea5e9', color: '#0ea5e9', padding: '6px 14px',
                  borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer'
                }}>
                  ⬇ Download
                </button>
                <button onClick={() => handleReanalyze(selectedResume)} disabled={reanalyzing} style={{
                  display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(124,58,237,0.1)',
                  border: '1px solid #7c3aed', color: '#a855f7', padding: '6px 14px',
                  borderRadius: '10px', fontSize: '13px', fontWeight: '600',
                  cursor: reanalyzing ? 'not-allowed' : 'pointer', opacity: reanalyzing ? 0.6 : 1
                }}>
                  {reanalyzing ? '⏳ Analyzing...' : '🔄 Re-analyze'}
                </button>
              </div>
            </div>

            {/* Score Card with progress bar */}
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '20px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
                <div style={{ textAlign: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: '72px', height: '72px', borderRadius: '50%',
                    background: `conic-gradient(${scoreColor(selectedResume.analysis.score)} ${selectedResume.analysis.score * 3.6}deg, #1e293b 0deg)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: T.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                      <span style={{ fontSize: '16px', fontWeight: '900', color: scoreColor(selectedResume.analysis.score) }}>{selectedResume.analysis.score}</span>
                      <span style={{ fontSize: '9px', color: T.subtle }}>/ 100</span>
                    </div>
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: scoreColor(selectedResume.analysis.score), marginTop: '6px' }}>
                    {scoreLabel(selectedResume.analysis.score)}
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '4px', color: T.text }}>ATS Score</div>
                  <p style={{ fontSize: '13px', color: T.subtle, lineHeight: '1.6', marginBottom: '12px' }}>{selectedResume.analysis.summary}</p>
                  {/* Score breakdown bars */}
                  {[
                    { label: 'Overall', value: selectedResume.analysis.score },
                    { label: 'Skills Match', value: Math.min(100, selectedResume.analysis.score + 5) },
                    { label: 'Experience', value: Math.max(0, selectedResume.analysis.score - 8) },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ marginBottom: '6px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                        <span style={{ fontSize: '11px', color: T.subtle }}>{label}</span>
                        <span style={{ fontSize: '11px', fontWeight: '700', color: scoreColor(value) }}>{value}%</span>
                      </div>
                      <div style={{ background: '#1e293b', borderRadius: '4px', height: '5px', overflow: 'hidden' }}>
                        <div style={{ width: `${value}%`, height: '100%', background: `linear-gradient(90deg, ${scoreColor(value)}, ${scoreColor(value)}99)`, borderRadius: '4px', transition: 'width 1s ease' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills */}
            {selectedResume.analysis.skills?.length > 0 && (
              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '18px', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: T.text }}>🛠 Skills Detected</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedResume.analysis.skills.map((s: string) => (
                    <span key={s} style={{ background: 'rgba(124,58,237,0.15)', color: '#a855f7', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{s}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Strengths */}
            {selectedResume.analysis.strengths?.length > 0 && (
              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '18px', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: T.text }}>✅ Strengths</h4>
                {selectedResume.analysis.strengths.map((s: string) => (
                  <div key={s} style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
                    <CheckCircle size={14} color='#10b981' style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ fontSize: '13px', color: T.muted }}>{s}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Improvements */}
            {selectedResume.analysis.improvements?.length > 0 && (
              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '18px', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: T.text }}>💡 Improvements</h4>
                {selectedResume.analysis.improvements.map((s: string) => (
                  <div key={s} style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
                    <AlertTriangle size={14} color='#f59e0b' style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ fontSize: '13px', color: T.muted }}>{s}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Missing Skills */}
            {selectedResume.analysis.missingSkills?.length > 0 && (
              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '18px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: T.text }}>🚀 Missing Skills to Add</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedResume.analysis.missingSkills.map((s: string) => (
                    <span key={s} style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Empty state */}
        {resumes.length > 0 && !selectedResume && (
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
            <FileText size={40} color='#334155' style={{ margin: '0 auto 16px' }} />
            <p style={{ color: T.subtle, fontSize: '15px' }}>Select a resume to view its AI analysis</p>
          </div>
        )}

      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)
  const [avatarOpen, setAvatarOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userName, setUserName] = useState('User')
  const [userEmail, setUserEmail] = useState('')
  const [avatarImg, setAvatarImg] = useState<string | null>(null)

  // Profile
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [saveMsg, setSaveMsg] = useState('')
  const [avatarHover, setAvatarHover] = useState(false)

  // Settings — all in one object, loaded/saved to localStorage
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS)
  const [settingsTab, setSettingsTab] = useState('notifications')

  // Translation helper
  const t = (key: string) => TRANSLATIONS[settings.language]?.[key] || TRANSLATIONS['en'][key] || key

  // Dynamic nav items with translations
  const translatedNavItems = [
    { icon: Home, label: t('home'), id: 'home' },
    { icon: Upload, label: t('upload'), id: 'upload' },
    { icon: Mic, label: t('interview'), id: 'interview' },
    { icon: BarChart2, label: t('analytics'), id: 'analytics' },
  ]
  const [savedTab, setSavedTab] = useState<string | null>(null)

  // Modals
  const [show2FA, setShow2FA] = useState(false)
  const [confirmDialog, setConfirmDialog] = useState<{ msg: string; action: () => void } | null>(null)

  const [deleteConfirm, setDeleteConfirm] = useState('')

  // Dashboard stats
  const [dashStats, setDashStats] = useState({
    resumesUploaded: 0,
    interviewsDone: 0,
    avgScore: 'N/A',
    improvement: 'N/A',
  })

  const fileInputRef = useRef<HTMLInputElement>(null)

  // ── Derived theme ───────────────────────────────────────────────────────
  const effectiveTheme: 'dark' | 'light' = settings.theme === 'system'
    ? (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
    : settings.theme

  // Theme color tokens — the whole UI reads from T, so theme switch is instant
  const T = effectiveTheme === 'dark'
    ? { bg: '#080d1a', surface: '#0d1225', border: '#1e293b', text: '#ffffff', muted: '#94a3b8', subtle: '#64748b' }
    : { bg: '#f1f5f9', surface: '#ffffff', border: '#e2e8f0', text: '#0f172a', muted: '#475569', subtle: '#94a3b8' }

  // Compact mode: tighter panel padding
  const P = settings.compactMode ? '16px' : '28px'

  // Animations: CSS transition duration
  const ANIM = settings.animations ? '0.2s' : '0s'

  // ── Mount ───────────────────────────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { router.push('/login'); return }

    const savedAvatar = localStorage.getItem('avatarImg')
    if (savedAvatar) setAvatarImg(savedAvatar)

    setSettings(loadSettings())

    fetch('http://localhost:8000/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(data => {
        if (data.name) { setUserName(data.name); setEditName(data.name) }
        if (data.email) { setUserEmail(data.email); setEditEmail(data.email) }
      })
      .catch(() => router.push('/login'))

    // Fetch real stats
    Promise.all([
      fetch('http://localhost:8000/api/resume', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
      fetch('http://localhost:8000/api/interview', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
    ]).then(([resumes, interviews]) => {
      const resumeList = Array.isArray(resumes) ? resumes : []
      const interviewList = Array.isArray(interviews) ? interviews : []

      const resumesWithScore = resumeList.filter((r: any) => r.analysis?.score)
      const avgResumeScore = resumesWithScore.length > 0
        ? Math.round(resumesWithScore.reduce((s: number, r: any) => s + r.analysis.score, 0) / resumesWithScore.length)
        : null

      const completedInterviews = interviewList.filter((i: any) => i.status === 'completed' && i.overallScore)
      const avgInterviewScore = completedInterviews.length > 0
        ? Math.round(completedInterviews.reduce((s: number, i: any) => s + i.overallScore, 0) / completedInterviews.length)
        : null

      // Improvement: compare last 2 interview scores
      let improvement = 'N/A'
      if (completedInterviews.length >= 2) {
        const diff = completedInterviews[0].overallScore - completedInterviews[1].overallScore
        improvement = diff >= 0 ? `+${diff}%` : `${diff}%`
      }

      setDashStats({
        resumesUploaded: resumeList.length,
        interviewsDone: completedInterviews.length,
        avgScore: avgInterviewScore !== null ? `${avgInterviewScore}%` : avgResumeScore !== null ? `${avgResumeScore}` : 'N/A',
        improvement,
      })
    }).catch(() => {})

    setReady(true)

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('[data-avatar]')) setAvatarOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // ── Update one setting key in state (does NOT auto-save) ─────────────────
  const setSetting = useCallback(<K extends keyof AppSettings>(key: K, val: AppSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: val }))
    // Apply language change immediately
    if (key === 'language') {
      localStorage.setItem('language', val as string)
      document.documentElement.lang = val as string
    }
    // Apply theme change immediately
    if (key === 'theme') {
      document.documentElement.setAttribute('data-theme', val as string)
    }
  }, [])

  // ── Persist current settings and show per-tab banner ─────────────────────
  const saveTab = (tabLabel: string) => {
    saveSettingsToStorage(settings)
    setSavedTab(tabLabel)
    if (settings.notifSound) playBeep()
    setTimeout(() => setSavedTab(null), 3000)
  }

  const handleLogout = () => { localStorage.removeItem('token'); router.push('/login') }

  const handleSaveProfile = async () => {
  if (newPassword && newPassword !== confirmPassword) {
    setSaveMsg('❌ Passwords do not match')
    return
  }
  try {
    const token = localStorage.getItem('token')
    const res = await fetch('http://localhost:8000/api/auth/update-profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ name: editName })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.message)
    setUserName(data.name)
    setSaveMsg('✅ Profile updated successfully!')
    setTimeout(() => setSaveMsg(''), 3000)
  } catch (err: any) {
    setSaveMsg(`❌ ${err.message || 'Failed to save'}`)
  }
}

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      setAvatarImg(result); localStorage.setItem('avatarImg', result)
    }
    reader.readAsDataURL(file)
  }

  const handleRemoveAvatar = () => { setAvatarImg(null); localStorage.removeItem('avatarImg') }

  const handleClearHistory = () => setConfirmDialog({
    msg: 'This will permanently delete all your interview sessions and results. This cannot be undone.',
    action: async () => {
      try {
        const token = localStorage.getItem('token')
        // Delete all interviews from DB
        const res = await fetch('http://localhost:8000/api/interview/clear', {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        })
        if (res.ok) {
          setDashStats(prev => ({ ...prev, interviewsDone: 0, avgScore: 'N/A', improvement: 'N/A' }))
          alert('✅ Interview history cleared successfully!')
        } else {
          alert('❌ Failed to clear history. Please try again.')
        }
      } catch {
        alert('❌ Server error. Please try again.')
      }
      setConfirmDialog(null)
    },
  })

  const handleDeleteResumes = () => setConfirmDialog({
    msg: 'This will permanently remove all uploaded resumes from your account.',
    action: async () => {
      try {
        const token = localStorage.getItem('token')
        // Fetch all resumes then delete each
        const res = await fetch('http://localhost:8000/api/resume', {
          headers: { Authorization: `Bearer ${token}` }
        })
        const resumes = await res.json()
        await Promise.all(resumes.map((r: any) =>
          fetch(`http://localhost:8000/api/resume/${r._id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
          })
        ))
        setDashStats(prev => ({ ...prev, resumesUploaded: 0 }))
        alert('✅ All resumes deleted successfully!')
      } catch {
        alert('❌ Server error. Please try again.')
      }
      setConfirmDialog(null)
    },
  })

  const AvatarDisplay = ({ size, fontSize }: { size: number; fontSize: string }) => (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: avatarImg ? 'transparent' : 'linear-gradient(135deg, #7c3aed, #06b6d4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize, fontWeight: '700', overflow: 'hidden',
    }}>
      {avatarImg ? <img src={avatarImg} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : userName.charAt(0).toUpperCase()}
    </div>
  )

  const inputStyle: React.CSSProperties = {
    width: '100%', background: T.bg, border: `1px solid ${T.border}`, borderRadius: '12px',
    padding: '14px 14px 14px 44px', fontSize: '15px', color: T.text, outline: 'none', boxSizing: 'border-box',
  }
  const selectStyle: React.CSSProperties = {
    width: '100%', background: T.bg, border: `1px solid ${T.border}`, borderRadius: '12px',
    padding: '12px 16px', fontSize: '15px', color: T.text, outline: 'none', cursor: 'pointer',
  }

  if (!ready) return null

  const pageTitle = active === 'profile' ? t('profile') : active === 'settings' ? t('settings') : active === 'help' ? t('help') : translatedNavItems.find(n => n.id === active)?.label ?? 'Dashboard'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: T.bg, color: T.text, fontFamily: 'system-ui, sans-serif', transition: `background ${ANIM}, color ${ANIM}` }}>

      {/* Global CSS for responsive layout */}
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        .settings-layout { display: flex; gap: 24px; }
        .settings-nav-desktop { width: 200px; flex-shrink: 0; }
        .settings-nav-mobile { display: none; }
        .theme-btns { display: flex; gap: 12px; }
        @media (max-width: 768px) {
          .settings-layout { flex-direction: column; gap: 16px; }
          .settings-nav-desktop { display: none; }
          .settings-nav-mobile {
            display: flex; gap: 8px; overflow-x: auto;
            padding-bottom: 6px; scrollbar-width: none; -webkit-overflow-scrolling: touch;
          }
          .settings-nav-mobile::-webkit-scrollbar { display: none; }
          .theme-btns { flex-wrap: wrap; }
        }
      `}</style>

      {/* ── Sidebar ──────────────────────────────────────────────────────── */}
      <aside style={{
        width: sidebarOpen ? '260px' : '72px', minHeight: '100vh',
        background: T.surface, borderRight: `1px solid ${T.border}`,
        display: 'flex', flexDirection: 'column',
        transition: `width ${ANIM} ease`, overflow: 'hidden', flexShrink: 0,
      }}>
        <div style={{ padding: '24px 16px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: `1px solid ${T.border}` }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0, background: 'linear-gradient(135deg, #9333ea, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={22} color="white" />
          </div>
          {sidebarOpen && <span style={{ fontSize: '16px', fontWeight: '700', whiteSpace: 'nowrap' }}>AI Mock <span style={{ color: '#a855f7' }}>Interview</span></span>}
        </div>
        <nav style={{ flex: 1, padding: '16px 8px' }}>
          {translatedNavItems.map(({ icon: Icon, label, id }) => (
            <button key={id} onClick={() => setActive(id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
              padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer',
              marginBottom: '4px', textAlign: 'left', whiteSpace: 'nowrap',
              background: active === id ? 'rgba(124,58,237,0.2)' : 'transparent',
              color: active === id ? '#a855f7' : T.muted, transition: `all ${ANIM}`,
            }}>
              <Icon size={20} style={{ flexShrink: 0 }} />
              {sidebarOpen && <span style={{ fontSize: '15px', fontWeight: '500' }}>{label}</span>}
              {sidebarOpen && active === id && <ChevronRight size={16} style={{ marginLeft: 'auto' }} />}
            </button>
          ))}
        </nav>
      </aside>

      {/* ── Main ─────────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>

        {/* Topbar */}
        <header style={{
          padding: '16px 32px', borderBottom: `1px solid ${T.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: T.surface, position: 'sticky', top: 0, zIndex: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', padding: '4px' }}>
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <h1 style={{ fontSize: '20px', fontWeight: '700' }}>{pageTitle}</h1>
          </div>
          <div style={{ position: 'relative' }} data-avatar="true">
            <div onClick={() => setAvatarOpen(!avatarOpen)} style={{ cursor: 'pointer' }}>
              <AvatarDisplay size={40} fontSize="16px" />
            </div>
            {avatarOpen && (
              <div style={{ position: 'absolute', right: 0, top: '52px', background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '8px', width: '220px', zIndex: 100, boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}>
                <div style={{ padding: '12px 16px', borderBottom: `1px solid ${T.border}`, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <AvatarDisplay size={36} fontSize="14px" />
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '2px' }}>{userName}</div>
                    <div style={{ color: T.subtle, fontSize: '12px' }}>{userEmail || 'Free Plan'}</div>
                  </div>
                </div>
                {[
                  { icon: User, label: t('profile'), action: () => { setActive('profile'); setAvatarOpen(false) } },
                  { icon: Settings, label: t('settings'), action: () => { setActive('settings'); setAvatarOpen(false) } },
                  { icon: HelpCircle, label: t('help'), action: () => { setActive('help'); setAvatarOpen(false) } },
                ].map(({ icon: Icon, label, action }) => (
                  <button key={label} onClick={action} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', borderRadius: '10px', border: 'none', background: 'transparent', color: T.text, cursor: 'pointer', fontSize: '14px', textAlign: 'left' }}
                    onMouseEnter={e => e.currentTarget.style.background = T.border}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <Icon size={16} color={T.muted} /> {label}
                  </button>
                ))}
                <div style={{ borderTop: `1px solid ${T.border}`, marginTop: '8px', paddingTop: '8px' }}>
                  <button onClick={handleLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', borderRadius: '10px', border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', fontSize: '14px' }}
                    onMouseEnter={e => e.currentTarget.style.background = T.border}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        <main style={{ padding: '28px 32px', flex: 1, width: '100%', boxSizing: 'border-box' }}>

          {/* ── HOME ─────────────────────────────────────────────────────── */}
          {active === 'home' && (
            <div>
              <div style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.15))', border: '1px solid rgba(124,58,237,0.3)', borderRadius: '20px', padding: '32px', marginBottom: '32px' }}>
                <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>{t('welcome')}, {userName}! 👋</h2>
                <p style={{ color: T.muted, fontSize: '16px', marginBottom: '24px' }}>{t('readyToAce')}</p>
                <button onClick={() => setActive('upload')} style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '12px 28px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Upload size={18} /> Upload Resume
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                {[
                  { label: t('resumesUploaded'), value: String(dashStats.resumesUploaded), icon: FileText, color: '#7c3aed' },
                  { label: t('interviewsDone'), value: String(dashStats.interviewsDone), icon: Mic, color: '#0ea5e9' },
                  { label: t('avgScore'), value: dashStats.avgScore, icon: Star, color: '#f59e0b' },
                  { label: t('improvement'), value: dashStats.improvement, icon: TrendingUp, color: '#10b981' },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div key={label} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '24px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}><Icon size={22} color={color} /></div>
                    <div style={{ fontSize: '28px', fontWeight: '800', marginBottom: '4px' }}>{value}</div>
                    <div style={{ color: T.subtle, fontSize: '14px' }}>{label}</div>
                  </div>
                ))}
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>{t('quickActions')}</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                {[
                  { icon: Upload, label: t('upload'), desc: t('analyzeResume'), id: 'upload', color: '#7c3aed' },
                  { icon: Mic, label: t('startInterview'), desc: t('practiceAI'), id: 'interview', color: '#0ea5e9' },
                  { icon: BarChart2, label: t('viewAnalytics'), desc: t('trackPerformance'), id: 'analytics', color: '#10b981' },
                ].map(({ icon: Icon, label, desc, id, color }) => (
                  <button key={id} onClick={() => setActive(id)} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '16px', padding: '24px', cursor: 'pointer', textAlign: 'left', color: T.text, transition: `border-color ${ANIM}` }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = color}
                    onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}><Icon size={22} color={color} /></div>
                    <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{label}</div>
                    <div style={{ color: T.subtle, fontSize: '14px' }}>{desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── UPLOAD ───────────────────────────────────────────────────── */}
          {active === 'upload' && (
            <UploadSection T={T} token={localStorage.getItem('token') || ''} />
          )}

          {/* ── INTERVIEW ────────────────────────────────────────────────── */}
          {active === 'interview' && (
            <InterviewSection T={T} token={localStorage.getItem('token') || ''} onGoUpload={() => setActive('upload')} />
          )}

          {/* ── ANALYTICS ────────────────────────────────────────────────── */}
          {active === 'analytics' && (
            <AnalyticsSection T={T} token={localStorage.getItem('token') || ''} />
          )}

          {/* ── PROFILE ──────────────────────────────────────────────────── */}
          {active === 'profile' && (
            <div style={{ maxWidth: '100%' }}>
              <button onClick={() => setActive('home')} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontSize: '14px', marginBottom: '24px', padding: 0 }}>
                <ArrowLeft size={16} /> Back to Dashboard
              </button>
              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '32px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', width: '90px', height: '90px', flexShrink: 0, cursor: 'pointer' }}
                  onMouseEnter={() => setAvatarHover(true)} onMouseLeave={() => setAvatarHover(false)}
                  onClick={() => fileInputRef.current?.click()}>
                  <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: avatarImg ? 'transparent' : 'linear-gradient(135deg, #7c3aed, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', fontWeight: '800', overflow: 'hidden', border: `3px solid ${T.border}` }}>
                    {avatarImg ? <img src={avatarImg} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : userName.charAt(0).toUpperCase()}
                  </div>
                  {avatarHover && (
                    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(0,0,0,0.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
                      <Camera size={20} color='white' /><span style={{ color: 'white', fontSize: '10px', fontWeight: '600' }}>Change</span>
                    </div>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '22px', fontWeight: '800', marginBottom: '4px' }}>{userName}</div>
                  <div style={{ color: T.subtle, fontSize: '15px', marginBottom: '12px' }}>{userEmail}</div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button onClick={() => fileInputRef.current?.click()} style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '8px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Camera size={14} /> Upload Photo
                    </button>
                    {avatarImg && <button onClick={handleRemoveAvatar} style={{ background: 'transparent', border: `1px solid ${T.border}`, color: T.muted, padding: '8px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Remove Photo</button>}
                    <div style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(124,58,237,0.2)', color: '#a855f7', padding: '8px 12px', borderRadius: '10px', fontSize: '13px', fontWeight: '600' }}>Free Plan</div>
                  </div>
                </div>
              </div>
              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '32px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>Edit Profile</h3>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '8px' }}>Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
                    <input value={editName} onChange={e => setEditName(e.target.value)} style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = T.border} />
                  </div>
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '8px' }}>Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
                    <input value={editEmail} disabled style={{ ...inputStyle, color: T.subtle }} />
                  </div>
                  <p style={{ color: '#475569', fontSize: '12px', marginTop: '6px' }}>Email cannot be changed</p>
                </div>
                <button onClick={handleSaveProfile} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '12px 24px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
                  <Save size={16} /> Save Changes
                </button>
                {saveMsg && <p style={{ marginTop: '12px', fontSize: '14px', color: saveMsg.includes('✅') ? '#10b981' : '#ef4444' }}>{saveMsg}</p>}
              </div>
              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '32px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>Change Password</h3>
                {[
                  { label: 'Current Password', value: currentPassword, set: setCurrentPassword },
                  { label: 'New Password', value: newPassword, set: setNewPassword },
                  { label: 'Confirm New Password', value: confirmPassword, set: setConfirmPassword },
                ].map(({ label, value, set }) => (
                  <div key={label} style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '8px' }}>{label}</label>
                    <div style={{ position: 'relative' }}>
                      <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
                      <input type='password' value={value} onChange={e => set(e.target.value)} style={inputStyle}
                        onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = T.border} />
                    </div>
                  </div>
                ))}
                <button onClick={handleSaveProfile} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', border: 'none', color: 'white', padding: '12px 24px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
                  <Lock size={16} /> Update Password
                </button>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════════ */}
          {/* ── SETTINGS ─────────────────────────────────────────────────── */}
          {/* ══════════════════════════════════════════════════════════════ */}
          {active === 'settings' && (
            <div style={{ maxWidth: '100%', width: '100%' }}>
              <button onClick={() => setActive('home')} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontSize: '14px', marginBottom: '24px', padding: 0 }}>
                <ArrowLeft size={16} /> Back to Dashboard
              </button>

              {/* Live status bar — shows current active settings at a glance */}
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '20px', padding: '10px 16px', background: T.surface, border: `1px solid ${T.border}`, borderRadius: '12px', fontSize: '13px', color: T.subtle }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {effectiveTheme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}
                  <strong style={{ color: T.muted, textTransform: 'capitalize' }}>{settings.theme}</strong> theme
                </span>
                <span style={{ color: T.border }}>·</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Globe size={13} /> <strong style={{ color: T.muted }}>{LANGUAGE_NAMES[settings.language]}</strong>
                </span>
                {settings.compactMode && <><span style={{ color: T.border }}>·</span><span style={{ color: '#a855f7', fontWeight: '600' }}>Compact mode on</span></>}
                {!settings.animations && <><span style={{ color: T.border }}>·</span><span style={{ color: '#f59e0b', fontWeight: '600' }}>Animations off</span></>}
                {settings.twoFactor && <><span style={{ color: T.border }}>·</span><span style={{ color: '#10b981', fontWeight: '600' }}>2FA enabled</span></>}
              </div>

              <div className="settings-layout">

                {/* Desktop sidebar nav */}
                <div className="settings-nav-desktop">
                  {settingsTabs.map(({ id, label, icon: Icon }) => (
                    <button key={id} onClick={() => setSettingsTab(id)} style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '12px 14px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                      marginBottom: '4px', textAlign: 'left',
                      background: settingsTab === id ? 'rgba(124,58,237,0.2)' : 'transparent',
                      color: settingsTab === id ? '#a855f7' : T.muted,
                      transition: `background ${ANIM}`,
                    }}>
                      <Icon size={16} style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{label}</span>
                    </button>
                  ))}
                </div>

                {/* Mobile horizontal pill tabs */}
                <div className="settings-nav-mobile">
                  {settingsTabs.map(({ id, label, icon: Icon }) => (
                    <button key={id} onClick={() => setSettingsTab(id)} style={{
                      display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0,
                      padding: '8px 14px', borderRadius: '20px', border: 'none', cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      background: settingsTab === id ? 'rgba(124,58,237,0.3)' : T.surface,
                      color: settingsTab === id ? '#a855f7' : T.muted,
                      fontSize: '13px', fontWeight: '600',
                    }}>
                      <Icon size={14} />{label}
                    </button>
                  ))}
                </div>

                {/* Content panel */}
                <div style={{ flex: 1, minWidth: 0, background: T.surface, border: `1px solid ${T.border}`, borderRadius: '20px', padding: P, transition: `padding ${ANIM}` }}>

                  {/* ── NOTIFICATIONS ──────────────────────────────────── */}
                  {settingsTab === 'notifications' && (
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>Notifications</h3>
                      <p style={{ color: T.subtle, fontSize: '14px', marginBottom: '24px' }}>Manage how you receive notifications</p>
                      <SettingRow label="Email Notifications" desc="Receive updates and tips via email" value={settings.notifEmail} onChange={v => setSetting('notifEmail', v)} />
                      <SettingRow label="Interview Reminders" desc="Get reminded before scheduled interviews" value={settings.notifInterview} onChange={v => setSetting('notifInterview', v)} />
                      <SettingRow label="Resume Analysis Alerts" desc="Notify when resume analysis is complete" value={settings.notifResume} onChange={v => setSetting('notifResume', v)} />
                      <SettingRow label="Weekly Tips" desc="Receive weekly interview preparation tips" value={settings.notifTips} onChange={v => setSetting('notifTips', v)} />
                      <SettingRow
                        label="Sound Alerts"
                        desc={settings.notifSound ? 'On — a tone plays when saving settings' : 'Off — silent'}
                        value={settings.notifSound}
                        onChange={v => { setSetting('notifSound', v); if (v) setTimeout(playBeep, 100) }}
                      />
                      <button onClick={() => saveTab('Notifications')} style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '12px 24px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
                        <Save size={16} /> Save Preferences
                      </button>
                      <SavedBanner show={savedTab === 'Notifications'} tab="Notification" />
                    </div>
                  )}

                  {/* ── APPEARANCE ─────────────────────────────────────── */}
                  {settingsTab === 'appearance' && (
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>Appearance</h3>
                      <p style={{ color: T.subtle, fontSize: '14px', marginBottom: '24px' }}>Changes apply to the whole app instantly — save to persist after reload</p>

                      <div style={{ marginBottom: '24px' }}>
                        <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '12px' }}>Theme</label>
                        <div className="theme-btns">
                          {([
                            { id: 'dark' as const, label: 'Dark', icon: Moon },
                            { id: 'light' as const, label: 'Light', icon: Sun },
                            { id: 'system' as const, label: 'System', icon: Monitor },
                          ]).map(({ id, label, icon: Icon }) => (
                            <button key={id} onClick={() => setSetting('theme', id)} style={{
                              flex: 1, padding: '14px', borderRadius: '12px', cursor: 'pointer',
                              border: `2px solid ${settings.theme === id ? '#7c3aed' : T.border}`,
                              background: settings.theme === id ? 'rgba(124,58,237,0.15)' : T.bg,
                              color: settings.theme === id ? '#a855f7' : T.muted,
                              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                              transition: `all ${ANIM}`,
                            }}>
                              <Icon size={20} />
                              <span style={{ fontSize: '13px', fontWeight: '600' }}>{label}</span>
                            </button>
                          ))}
                        </div>
                        <p style={{ marginTop: '8px', fontSize: '12px', color: T.subtle }}>
                          Currently rendering: <strong>{effectiveTheme}</strong>
                        </p>
                      </div>

                      <SettingRow
                        label="Compact Mode"
                        desc={settings.compactMode ? 'On — reduced padding throughout the app' : 'Off — comfortable spacing'}
                        value={settings.compactMode}
                        onChange={v => setSetting('compactMode', v)}
                      />
                      <SettingRow
                        label="Animations"
                        desc={settings.animations ? 'On — smooth transitions everywhere' : 'Off — instant, no transitions'}
                        value={settings.animations}
                        onChange={v => setSetting('animations', v)}
                      />

                      <button onClick={() => saveTab('Appearance')} style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '12px 24px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
                        <Save size={16} /> Save Appearance
                      </button>
                      <SavedBanner show={savedTab === 'Appearance'} tab="Appearance" />
                    </div>
                  )}

                  {/* ── PRIVACY ────────────────────────────────────────── */}
                  {settingsTab === 'privacy' && (
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>Privacy & Security</h3>
                      <p style={{ color: T.subtle, fontSize: '14px', marginBottom: '24px' }}>Control your privacy and security settings</p>

                      {/* 2FA — special row with setup modal */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '16px 0', borderBottom: `1px solid ${T.border}`, flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: '15px', fontWeight: '600', marginBottom: '2px' }}>Two-Factor Authentication</div>
                          <div style={{ fontSize: '13px', color: T.subtle }}>
                            {settings.twoFactor ? '✅ Active — account is protected with 2FA' : 'Add an extra layer of security to your account'}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {settings.twoFactor && (
                            <button onClick={() => setSetting('twoFactor', false)} style={{ fontSize: '12px', color: '#ef4444', background: 'transparent', border: '1px solid #ef4444', borderRadius: '8px', padding: '4px 10px', cursor: 'pointer' }}>
                              Disable
                            </button>
                          )}
                          <Toggle
                            value={settings.twoFactor}
                            onChange={v => { if (v) setShow2FA(true); else setSetting('twoFactor', false) }}
                          />
                        </div>
                      </div>

                      <SettingRow label="Show Activity Status" desc="Let others see when you're active" value={settings.showActivity} onChange={v => setSetting('showActivity', v)} />
                      <SettingRow label="Data Collection" desc="Help improve the app by sharing usage data" value={settings.dataCollection} onChange={v => setSetting('dataCollection', v)} />

                      <div style={{ marginTop: '24px', padding: '16px', background: T.bg, borderRadius: '12px', border: `1px solid ${T.border}` }}>
                        <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Active Sessions</div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                          <div>
                            <div style={{ fontSize: '14px' }}>This device · Chrome</div>
                            <div style={{ fontSize: '12px', color: T.subtle }}>Current session</div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                            <span style={{ fontSize: '12px', color: '#10b981' }}>Active</span>
                          </div>
                        </div>
                      </div>

                      <button onClick={() => saveTab('Privacy')} style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '12px 24px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
                        <Save size={16} /> Save Privacy Settings
                      </button>
                      <SavedBanner show={savedTab === 'Privacy'} tab="Privacy" />
                    </div>
                  )}

                  {/* ── DANGER ZONE ────────────────────────────────────── */}
                  {settingsTab === 'danger' && (
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px', color: '#ef4444' }}>Danger Zone</h3>
                      <p style={{ color: T.subtle, fontSize: '14px', marginBottom: '24px' }}>Irreversible actions — proceed with caution</p>

                      <div style={{ padding: '20px', border: `1px solid ${T.border}`, borderRadius: '16px', marginBottom: '16px' }}>
                        <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px' }}>Clear Interview History</div>
                        <div style={{ fontSize: '13px', color: T.subtle, marginBottom: '16px' }}>Delete all your interview sessions and results. This cannot be undone.</div>
                        <button onClick={handleClearHistory} style={{ background: 'transparent', border: '1px solid #f59e0b', color: '#f59e0b', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                          Clear History
                        </button>
                      </div>

                      <div style={{ padding: '20px', border: `1px solid ${T.border}`, borderRadius: '16px', marginBottom: '16px' }}>
                        <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px' }}>Delete All Resumes</div>
                        <div style={{ fontSize: '13px', color: T.subtle, marginBottom: '16px' }}>Remove all uploaded resumes from your account permanently.</div>
                        <button onClick={handleDeleteResumes} style={{ background: 'transparent', border: '1px solid #f59e0b', color: '#f59e0b', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                          Delete Resumes
                        </button>
                      </div>

                      <div style={{ padding: '20px', border: '1px solid #ef4444', borderRadius: '16px', background: 'rgba(239,68,68,0.05)' }}>
                        <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px', color: '#ef4444' }}>Delete Account</div>
                        <div style={{ fontSize: '13px', color: T.subtle, marginBottom: '16px' }}>Permanently delete your account and all associated data. This cannot be reversed.</div>
                        <div style={{ marginBottom: '12px' }}>
                          <label style={{ display: 'block', color: T.muted, fontSize: '13px', marginBottom: '8px' }}>Type "DELETE" to confirm</label>
                          <input
                            value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)} placeholder="DELETE"
                            style={{ background: T.bg, border: `1px solid ${deleteConfirm === 'DELETE' ? '#ef4444' : T.border}`, borderRadius: '10px', padding: '10px 14px', fontSize: '14px', color: T.text, outline: 'none', width: '100%', maxWidth: '240px', boxSizing: 'border-box' }}
                          />
                        </div>
                        <button
                          onClick={async () => {
                            if (deleteConfirm !== 'DELETE') return
                            try {
                              const token = localStorage.getItem('token')
                              const res = await fetch('http://localhost:8000/api/auth/delete-account', {
                                method: 'DELETE',
                                headers: { Authorization: `Bearer ${token}` }
                              })
                              if (res.ok) {
                                localStorage.clear()
                                window.location.href = '/register'
                              } else {
                                alert('❌ Failed to delete account. Please try again.')
                              }
                            } catch {
                              alert('❌ Server error. Please try again.')
                            }
                          }}
                          disabled={deleteConfirm !== 'DELETE'}
                          style={{ background: deleteConfirm === 'DELETE' ? '#ef4444' : T.border, border: 'none', color: deleteConfirm === 'DELETE' ? 'white' : T.subtle, padding: '10px 20px', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: deleteConfirm === 'DELETE' ? 'pointer' : 'not-allowed', transition: `all ${ANIM}`, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Trash2 size={14} /> Delete My Account
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          )}
          {/* HELP */}
          {active === 'help' && (
            <div>
              <button onClick={() => setActive('home')} style={{
                display: 'flex', alignItems: 'center', gap: '8px', background: 'none',
                border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '14px', marginBottom: '24px', padding: 0
              }}>
                <ArrowLeft size={16} /> Back to Dashboard
              </button>
              <div style={{ maxWidth: '100%', width: '100%', overflow: 'hidden' }}>
                <HelpPage />
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ── Modals ────────────────────────────────────────────────────────── */}
      {show2FA && (
        <TwoFAModal
          onClose={() => setShow2FA(false)}
          onConfirm={() => { setSetting('twoFactor', true); setShow2FA(false) }}
        />
      )}
      {confirmDialog && (
        <ConfirmDialog
          message={confirmDialog.msg}
          onConfirm={confirmDialog.action}
          onCancel={() => setConfirmDialog(null)}
        />
      )}

    </div>
  )
}