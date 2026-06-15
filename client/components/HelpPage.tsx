'use client'

import { useState, useRef, useEffect } from 'react'
import {
  Search, BookOpen, Video, Keyboard, MessageCircle, ChevronDown, ChevronUp,
  CheckCircle, AlertCircle, Clock, ExternalLink, ArrowLeft, Star, ThumbsUp,
  ThumbsDown, Send, Zap, Shield, Upload, Mic, BarChart2, User, Settings,
  FileText, HelpCircle, Bell, Globe, Trash2, ChevronRight, Activity,
  Mail, Phone, MessageSquare, Copy, Check, Hash, PlayCircle, Lightbulb,
  RefreshCw, Download, Lock
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Section = 'home' | 'guides' | 'faq' | 'shortcuts' | 'contact' | 'changelog'

interface FAQItem {
  q: string
  a: string
  category: string
}

interface GuideItem {
  id: string
  title: string
  desc: string
  steps: string[]
  icon: React.ElementType
  color: string
  time: string
}

interface ShortcutItem {
  keys: string[]
  action: string
  category: string
}

interface ChangelogItem {
  version: string
  date: string
  type: 'major' | 'minor' | 'fix'
  changes: string[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const FAQ_ITEMS: FAQItem[] = [
  // Account
  { category: 'Account', q: 'How do I reset my password?', a: 'Go to Settings → Privacy & Security. Click "Change Password" and enter your current password followed by your new password. If you\'ve forgotten your current password, log out and use the "Forgot Password" link on the login page.' },
  { category: 'Account', q: 'Can I change my email address?', a: 'For security reasons, email addresses cannot be changed directly in the app. Please contact our support team at support@aimockinterview.com with your request and we\'ll process it within 2 business days.' },
  { category: 'Account', q: 'How do I upload or change my profile photo?', a: 'Navigate to Profile (click your avatar → Profile, or click the camera icon on your avatar). Click "Upload Photo" or hover over your avatar and click "Change". Supported formats: JPG, PNG, GIF under 5MB.' },
  { category: 'Account', q: 'What is the Free Plan and what are its limits?', a: 'The Free Plan includes 3 resume uploads per month, 5 mock interview sessions, basic analytics, and email notifications. Upgrade to Pro for unlimited sessions, advanced analytics, priority support, and custom interview tracks.' },
  // Resume
  { category: 'Resume', q: 'What file formats does the resume upload support?', a: 'We support PDF and DOCX formats. PDF is recommended for best parsing accuracy. Maximum file size is 10MB. Make sure your resume uses standard fonts and is not password-protected.' },
  { category: 'Resume', q: 'Why is my resume not being parsed correctly?', a: 'Common causes: (1) The file is a scanned image rather than text-based PDF. (2) Resume uses tables or complex layouts. (3) Non-standard fonts. Try exporting your resume as a plain text PDF, or use our DOCX template available in the Upload section.' },
  { category: 'Resume', q: 'How long does resume analysis take?', a: 'Analysis typically completes in 15–45 seconds depending on document length and server load. You\'ll receive a notification (if enabled) and see the results appear in your dashboard automatically.' },
  // Interviews
  { category: 'Interviews', q: 'How does the AI mock interview work?', a: 'Upload your resume first — the AI uses your experience to generate personalized questions. During the interview, you can respond via text. The AI evaluates clarity, relevance, use of the STAR method, and keyword alignment with the target role.' },
  { category: 'Interviews', q: 'Can I choose the type of interview questions?', a: 'Yes! After uploading your resume, you can select question types: Behavioral (STAR-based), Technical, Role-specific, and Case Study. You can also set difficulty level from Entry to Senior.' },
  { category: 'Interviews', q: 'Why did my interview session time out?', a: 'Sessions automatically expire after 30 minutes of inactivity to protect your data. Your progress up to the last completed question is saved. Go to Analytics to review partial session results.' },
  { category: 'Interviews', q: 'How is my interview score calculated?', a: 'Scores are calculated across four dimensions: Communication (25%), Content Relevance (30%), Structure & Clarity (25%), and Keyword Match (20%). Each answer is scored individually and averaged for a final session score out of 100.' },
  // Settings
  { category: 'Settings', q: 'How do I enable Two-Factor Authentication?', a: 'Go to Settings → Privacy & Security. Toggle "Two-Factor Authentication" on. Scan the QR code with an authenticator app (Google Authenticator, Authy, etc.), enter the 6-digit code to verify, and 2FA will be active immediately.' },
  { category: 'Settings', q: 'How do I delete my account?', a: 'Go to Settings → Danger Zone. Type "DELETE" in the confirmation field and click "Delete My Account". This permanently removes all your data including resumes, interview history, and analytics. This action cannot be undone.' },
  { category: 'Settings', q: 'My theme/settings are not saving after I log out.', a: 'Make sure you click the "Save" button in each settings tab before navigating away. Settings are stored in your browser\'s localStorage and tied to your account. Clearing browser data will reset appearance preferences.' },
  // Billing
  { category: 'Billing', q: 'How do I upgrade to Pro?', a: 'Click the "Free Plan" badge in your Profile page, or contact us at billing@aimockinterview.com. We support credit/debit cards, UPI, and net banking. Pro plans start at ₹499/month or ₹4,499/year.' },
  { category: 'Billing', q: 'Can I get a refund?', a: 'We offer a 7-day money-back guarantee on all new Pro subscriptions. Contact billing@aimockinterview.com within 7 days of your purchase with your order ID. Refunds are processed within 5–7 business days.' },
]

const GUIDES: GuideItem[] = [
  {
    id: 'upload', title: 'Upload Your Resume', icon: Upload, color: '#7c3aed', time: '2 min',
    desc: 'Get started by uploading your resume for AI-powered analysis and personalized interview prep.',
    steps: [
      'Click "Upload Resume" in the sidebar or Home dashboard.',
      'Drag & drop your PDF or DOCX file, or click "Browse Files".',
      'Wait 15–45 seconds for the AI to analyze your resume.',
      'Review your analysis results — skills, gaps, and recommendations appear automatically.',
      'Return to the dashboard to start your first mock interview.',
    ],
  },
  {
    id: 'interview', title: 'Run a Mock Interview', icon: Mic, color: '#0ea5e9', time: '5 min',
    desc: 'Practice with AI-generated questions tailored to your resume and target role.',
    steps: [
      'Ensure you\'ve uploaded at least one resume (the AI uses it to personalize questions).',
      'Click "Mock Interview" in the sidebar.',
      'Select your target role, question type (Behavioral / Technical), and difficulty.',
      'Read each question carefully and type your answer in the response box.',
      'Click "Submit Answer" — the AI evaluates your response in real time.',
      'After all questions, view your detailed scorecard with improvement tips.',
    ],
  },
  {
    id: 'analytics', title: 'Read Your Analytics', icon: BarChart2, color: '#10b981', time: '3 min',
    desc: 'Understand your performance trends and identify areas for improvement.',
    steps: [
      'Click "Analytics" in the sidebar.',
      'The Overview tab shows your cumulative score trend across all sessions.',
      'Switch to "By Category" to see breakdowns: Communication, Content, Structure, Keywords.',
      'Click any session bar to drill into that interview\'s question-by-question scores.',
      'Use the "Export" button to download a PDF report to share with mentors.',
    ],
  },
  {
    id: 'settings', title: 'Customize Your Settings', icon: Settings, color: '#f59e0b', time: '2 min',
    desc: 'Personalize theme, notifications, privacy, and regional preferences.',
    steps: [
      'Click your avatar (top right) → Settings.',
      'Notifications tab: toggle email alerts, reminders, and sound on or off.',
      'Appearance tab: choose Dark, Light, or System theme. Enable Compact Mode to reduce spacing.',
      'Privacy tab: set up 2FA, manage activity visibility and data collection.',
      'Language tab: change your preferred language and timezone.',
      'Click "Save" in each tab — settings persist across sessions.',
    ],
  },
  {
    id: 'profile', title: 'Set Up Your Profile', icon: User, color: '#ec4899', time: '2 min',
    desc: 'Add your photo, update your name, and manage your account credentials.',
    steps: [
      'Click your avatar → Profile.',
      'Hover over the avatar circle and click "Change" to upload a photo (JPG/PNG, max 5MB).',
      'Edit your display name in the "Full Name" field and click "Save Changes".',
      'To change your password, fill in Current Password, New Password, and Confirm Password, then click "Update Password".',
      'Your email address is locked for security — contact support to change it.',
    ],
  },
  {
    id: '2fa', title: 'Enable Two-Factor Auth', icon: Shield, color: '#ef4444', time: '3 min',
    desc: 'Add an extra layer of security to protect your account with 2FA.',
    steps: [
      'Go to Settings → Privacy & Security.',
      'Toggle "Two-Factor Authentication" on.',
      'A setup modal opens — scan the QR code with Google Authenticator or Authy.',
      'Alternatively, copy the secret key and enter it manually in your auth app.',
      'Enter the 6-digit code shown in your authenticator app.',
      'Click "Verify" — 2FA is now active. A "Disable" button appears to turn it off later.',
    ],
  },
]

const SHORTCUTS: ShortcutItem[] = [
  { category: 'Navigation', keys: ['G', 'H'], action: 'Go to Home' },
  { category: 'Navigation', keys: ['G', 'U'], action: 'Go to Upload Resume' },
  { category: 'Navigation', keys: ['G', 'I'], action: 'Go to Mock Interview' },
  { category: 'Navigation', keys: ['G', 'A'], action: 'Go to Analytics' },
  { category: 'Navigation', keys: ['G', 'S'], action: 'Go to Settings' },
  { category: 'Navigation', keys: ['G', 'P'], action: 'Go to Profile' },
  { category: 'Navigation', keys: ['?'], action: 'Open Help' },
  { category: 'Navigation', keys: ['Esc'], action: 'Close modal / Go back' },
  { category: 'Sidebar', keys: ['['], action: 'Collapse sidebar' },
  { category: 'Sidebar', keys: [']'], action: 'Expand sidebar' },
  { category: 'Interview', keys: ['Tab'], action: 'Next question' },
  { category: 'Interview', keys: ['Shift', 'Tab'], action: 'Previous question' },
  { category: 'Interview', keys: ['Ctrl', 'Enter'], action: 'Submit answer' },
  { category: 'Interview', keys: ['Ctrl', 'R'], action: 'Restart interview session' },
  { category: 'General', keys: ['Ctrl', 'K'], action: 'Open command palette' },
  { category: 'General', keys: ['Ctrl', '/'], action: 'Focus search' },
  { category: 'General', keys: ['Ctrl', 'S'], action: 'Save current settings' },
  { category: 'General', keys: ['Ctrl', 'D'], action: 'Toggle dark / light mode' },
]

const CHANGELOG: ChangelogItem[] = [
  {
    version: '2.4.0', date: 'May 2025', type: 'major',
    changes: [
      'Added Two-Factor Authentication (2FA) setup flow with QR code support',
      'New Settings page with Appearance, Notifications, Privacy, Language & Danger Zone tabs',
      'Live theme switching — Dark, Light, and System modes now apply instantly',
      'Compact Mode and Animation toggle in Appearance settings',
      'Sound alerts with Web Audio API for notification feedback',
      'Settings now persist to localStorage across sessions',
    ],
  },
  {
    version: '2.3.1', date: 'Apr 2025', type: 'fix',
    changes: [
      'Fixed resume analysis failing on password-protected PDFs (now shows a clear error)',
      'Fixed mobile sidebar overlapping main content on screens under 768px',
      'Resolved avatar image not loading after page refresh in some browsers',
      'Fixed delete account button being clickable without "DELETE" confirmation text',
    ],
  },
  {
    version: '2.3.0', date: 'Mar 2025', type: 'minor',
    changes: [
      'Interview analytics now supports per-question drill-down view',
      'Added PDF export for analytics reports',
      'Language & Region settings — 7 languages supported',
      'Timezone selection with live local time preview',
      'Improved question scoring: STAR method detection added to evaluation engine',
    ],
  },
  {
    version: '2.2.0', date: 'Feb 2025', type: 'minor',
    changes: [
      'Profile photo upload with hover preview and instant remove',
      'Password change flow with strength indicator',
      'Active session display in Privacy settings',
      'Weekly Tips notification toggle',
      'Smoother sidebar collapse animation',
    ],
  },
  {
    version: '2.1.0', date: 'Jan 2025', type: 'minor',
    changes: [
      'Behavioral vs Technical question type selection',
      'Difficulty levels: Entry, Mid-level, Senior',
      'Session auto-save every 5 minutes',
      'Notification banners for analysis completion',
    ],
  },
  {
    version: '2.0.0', date: 'Dec 2024', type: 'major',
    changes: [
      'Complete UI redesign with dark-mode first aesthetic',
      'AI mock interview engine v2 with STAR scoring',
      'Multi-resume management (upload, tag, delete)',
      'Analytics dashboard with trend charts',
      'Free Plan / Pro Plan separation',
    ],
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

const FAQ_CATEGORIES = ['All', ...Array.from(new Set(FAQ_ITEMS.map(f => f.category)))]

// ─── Sub-components ───────────────────────────────────────────────────────────

function KbdKey({ k }: { k: string }) {
  return (
    <kbd style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      minWidth: '28px', height: '26px', padding: '0 6px',
      background: '#1e293b', border: '1px solid #334155', borderBottom: '3px solid #0f172a',
      borderRadius: '6px', fontSize: '12px', fontFamily: 'monospace', fontWeight: '700',
      color: '#e2e8f0', letterSpacing: '0.5px',
    }}>
      {k}
    </kbd>
  )
}

function StatusDot({ status }: { status: 'operational' | 'degraded' | 'outage' }) {
  const map = {
    operational: { color: '#10b981', label: 'Operational' },
    degraded: { color: '#f59e0b', label: 'Degraded' },
    outage: { color: '#ef4444', label: 'Outage' },
  }
  const { color, label } = map[status]
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
      <span style={{ position: 'relative', width: '8px', height: '8px' }}>
        <span style={{ display: 'block', width: '8px', height: '8px', borderRadius: '50%', background: color }} />
        <span style={{
          position: 'absolute', inset: '-3px', borderRadius: '50%',
          background: color, opacity: 0.3, animation: 'ping 1.5s ease-out infinite',
        }} />
      </span>
      <span style={{ fontSize: '13px', color, fontWeight: '600' }}>{label}</span>
    </span>
  )
}

// ─── Main HelpPage Component ──────────────────────────────────────────────────

export default function HelpPage({ onBack }: { onBack?: () => void }) {
  const [section, setSection] = useState<Section>('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  const [faqCategory, setFaqCategory] = useState('All')
  const [openGuide, setOpenGuide] = useState<string | null>(null)
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '', type: 'question' })
  const [contactSent, setContactSent] = useState(false)
  const [feedbackGiven, setFeedbackGiven] = useState<Record<number, 'up' | 'down'>>({})
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [changelogFilter, setChangelogFilter] = useState<'all' | 'major' | 'minor' | 'fix'>('all')
  const searchRef = useRef<HTMLInputElement>(null)

  // Global search across FAQ + guides
  const searchResults = searchQuery.trim().length > 1
    ? [
        ...FAQ_ITEMS.filter(f =>
          f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          f.a.toLowerCase().includes(searchQuery.toLowerCase())
        ).map(f => ({ type: 'faq' as const, item: f })),
        ...GUIDES.filter(g =>
          g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.desc.toLowerCase().includes(searchQuery.toLowerCase())
        ).map(g => ({ type: 'guide' as const, item: g })),
      ]
    : []

  const filteredFAQ = FAQ_ITEMS.filter(f =>
    (faqCategory === 'All' || f.category === faqCategory)
  )

  const filteredChangelog = CHANGELOG.filter(c =>
    changelogFilter === 'all' || c.type === changelogFilter
  )

  const handleContactSubmit = () => {
    if (!contactForm.name || !contactForm.email || !contactForm.message) return
    setContactSent(true)
    setTimeout(() => {
      setContactSent(false)
      setContactForm({ name: '', email: '', subject: '', message: '', type: 'question' })
    }, 4000)
  }

  const copyEmail = (email: string) => {
    navigator.clipboard.writeText(email)
    setCopiedKey(email)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', background: '#080d1a', border: '1px solid #1e293b', borderRadius: '10px',
    padding: '11px 14px', fontSize: '14px', color: 'white', outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  }

  const navItems: { id: Section; label: string; icon: React.ElementType }[] = [
    { id: 'home', label: 'Help Center', icon: HelpCircle },
    { id: 'guides', label: 'Getting Started', icon: BookOpen },
    { id: 'faq', label: 'FAQ', icon: MessageCircle },
    { id: 'shortcuts', label: 'Keyboard Shortcuts', icon: Keyboard },
    { id: 'contact', label: 'Contact Support', icon: MessageSquare },
    { id: 'changelog', label: "What's New", icon: Zap },
  ]

  return (
    // Find the root div in HelpPage.tsx and make sure it has:
<div style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>

      <style>{`
        @keyframes ping {
          0% { transform: scale(1); opacity: 0.3; }
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 600px; }
        }
        .help-section { animation: fadeIn 0.25s ease both; }
        .help-nav-btn { transition: background 0.15s, color 0.15s; }
        .help-nav-btn:hover { background: rgba(124,58,237,0.1) !important; color: #c4b5fd !important; }
        .faq-item { transition: border-color 0.15s; }
        .faq-item:hover { border-color: #334155 !important; }
        .guide-card { transition: border-color 0.2s, transform 0.15s; cursor: pointer; }
        .guide-card:hover { transform: translateY(-2px); }
        .contact-input:focus { border-color: #7c3aed !important; }
        .copy-btn { transition: background 0.15s; }
        .copy-btn:hover { background: #334155 !important; }
        .search-result-row { transition: background 0.15s; }
        .search-result-row:hover { background: #1e293b !important; }
        @media (max-width: 640px) {
          .help-nav { flex-wrap: wrap !important; gap: 6px !important; }
          .help-nav-btn { font-size: 12px !important; padding: 7px 10px !important; }
          .guide-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Back button */}
      {onBack && (
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '14px', marginBottom: '24px', padding: 0 }}>
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
      )}

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.25) 0%, rgba(6,182,212,0.1) 100%)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: '20px', padding: '40px 32px', marginBottom: '24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <HelpCircle size={22} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>Help Center</h1>
            <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>Everything you need to master AI Mock Interview</p>
          </div>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginTop: '20px' }}>
          <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
          <input
            ref={searchRef}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search guides, FAQs, shortcuts…"
            style={{ ...inputStyle, padding: '14px 14px 14px 48px', fontSize: '15px', borderRadius: '14px', border: '1px solid #334155' }}
            onFocus={e => e.target.style.borderColor = '#7c3aed'}
            onBlur={e => e.target.style.borderColor = '#334155'}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '18px', lineHeight: 1 }}>×</button>
          )}
        </div>

        {/* Live search results */}
        {searchQuery.trim().length > 1 && (
          <div style={{ marginTop: '8px', background: '#0d1225', border: '1px solid #1e293b', borderRadius: '12px', overflow: 'hidden' }}>
            {searchResults.length === 0
              ? <div style={{ padding: '20px', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>No results for "{searchQuery}"</div>
              : searchResults.slice(0, 6).map((r, i) => (
                <div key={i} className="search-result-row" onClick={() => {
                  setSearchQuery('')
                  if (r.type === 'faq') { setSection('faq'); setTimeout(() => setOpenFAQ(FAQ_ITEMS.indexOf(r.item as FAQItem)), 100) }
                  else { setSection('guides'); setTimeout(() => setOpenGuide((r.item as GuideItem).id), 100) }
                }} style={{ padding: '12px 16px', borderBottom: i < searchResults.length - 1 ? '1px solid #1e293b' : 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', padding: '2px 8px', borderRadius: '6px', background: r.type === 'faq' ? 'rgba(124,58,237,0.2)' : 'rgba(14,165,233,0.2)', color: r.type === 'faq' ? '#a855f7' : '#38bdf8', flexShrink: 0 }}>
                    {r.type === 'faq' ? 'FAQ' : 'Guide'}
                  </span>
                  <span style={{ fontSize: '14px', color: '#e2e8f0' }}>
                    {r.type === 'faq' ? (r.item as FAQItem).q : (r.item as GuideItem).title}
                  </span>
                  <ChevronRight size={14} color="#475569" style={{ marginLeft: 'auto', flexShrink: 0 }} />
                </div>
              ))
            }
          </div>
        )}
      </div>

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <div className="help-nav" style={{ display: 'flex', gap: '8px', marginBottom: '28px', overflowX: 'auto', paddingBottom: '4px' }}>
        {navItems.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setSection(id)} className="help-nav-btn"
            style={{
              display: 'flex', alignItems: 'center', gap: '7px', flexShrink: 0,
              padding: '9px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer',
              fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap',
              background: section === id ? 'rgba(124,58,237,0.25)' : '#0d1225',
              color: section === id ? '#a855f7' : '#94a3b8',
              outline: section === id ? '1px solid rgba(124,58,237,0.4)' : '1px solid #1e293b',
            }}>
            <Icon size={14} />{label}
          </button>
        ))}
      </div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* HOME ─────────────────────────────────────────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {section === 'home' && (
        <div className="help-section">

          {/* System Status */}
          <div style={{ background: '#0d1225', border: '1px solid #1e293b', borderRadius: '16px', padding: '20px 24px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Activity size={18} color="#10b981" />
                <span style={{ fontWeight: '700', fontSize: '15px' }}>System Status</span>
              </div>
              <a href="#" style={{ fontSize: '12px', color: '#64748b', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                View full status <ExternalLink size={11} />
              </a>
            </div>
            <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
              {[
                { service: 'API & Auth', status: 'operational' as const },
                { service: 'Resume Analysis', status: 'operational' as const },
                { service: 'Interview Engine', status: 'operational' as const },
                { service: 'Analytics', status: 'operational' as const },
              ].map(({ service, status }) => (
                <div key={service} style={{ background: '#080d1a', border: '1px solid #1e293b', borderRadius: '10px', padding: '12px 14px' }}>
                  <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>{service}</div>
                  <StatusDot status={status} />
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <h2 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '14px', color: '#e2e8f0' }}>Browse by topic</h2>
          <div className="guide-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '32px' }}>
            {[
              { id: 'guides', label: 'Getting Started', icon: BookOpen, color: '#7c3aed', desc: '6 step-by-step guides' },
              { id: 'faq', label: 'FAQ', icon: MessageCircle, color: '#0ea5e9', desc: `${FAQ_ITEMS.length} questions answered` },
              { id: 'shortcuts', label: 'Keyboard Shortcuts', icon: Keyboard, color: '#10b981', desc: `${SHORTCUTS.length} shortcuts` },
              { id: 'contact', label: 'Contact Support', icon: MessageSquare, color: '#f59e0b', desc: 'Avg. response: 4 hrs' },
              { id: 'changelog', label: "What's New", icon: Zap, color: '#ec4899', desc: `v${CHANGELOG[0].version} just released` },
            ].map(({ id, label, icon: Icon, color, desc }) => (
              <button key={id} onClick={() => setSection(id as Section)} className="guide-card"
                style={{ background: '#0d1225', border: `1px solid #1e293b`, borderRadius: '16px', padding: '20px', cursor: 'pointer', textAlign: 'left', color: 'white' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = color}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                  <Icon size={20} color={color} />
                </div>
                <div style={{ fontWeight: '700', fontSize: '15px', marginBottom: '4px' }}>{label}</div>
                <div style={{ color: '#64748b', fontSize: '13px' }}>{desc}</div>
              </button>
            ))}
          </div>

          {/* Popular questions */}
          <h2 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '14px', color: '#e2e8f0' }}>Popular questions</h2>
          <div style={{ background: '#0d1225', border: '1px solid #1e293b', borderRadius: '16px', overflow: 'hidden' }}>
            {FAQ_ITEMS.slice(0, 5).map((faq, i) => (
              <div key={i} onClick={() => { setSection('faq'); setTimeout(() => setOpenFAQ(i), 50) }}
                className="search-result-row"
                style={{ padding: '14px 20px', borderBottom: i < 4 ? '1px solid #1e293b' : 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <HelpCircle size={15} color="#64748b" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '14px', flex: 1 }}>{faq.q}</span>
                <ChevronRight size={15} color="#475569" style={{ flexShrink: 0 }} />
              </div>
            ))}
          </div>

          {/* Tips strip */}
          <div style={{ marginTop: '24px', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '14px', padding: '16px 20px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <Lightbulb size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: '1px' }} />
            <div>
              <div style={{ fontWeight: '700', fontSize: '14px', color: '#fbbf24', marginBottom: '4px' }}>Pro Tip</div>
              <div style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.5' }}>
                Press <KbdKey k="?" /> anywhere in the app to jump to this Help Center. Use <KbdKey k="Ctrl" /> + <KbdKey k="K" /> to open the command palette for instant navigation.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* GUIDES ──────────────────────────────────────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {section === 'guides' && (
        <div className="help-section">
          <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '6px' }}>Getting Started Guides</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>Step-by-step walkthroughs for every core feature</p>

          <div className="guide-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {GUIDES.map(guide => {
              const Icon = guide.icon
              const isOpen = openGuide === guide.id
              return (
                <div key={guide.id} className="guide-card"
                  style={{ background: '#0d1225', border: `1px solid ${isOpen ? guide.color : '#1e293b'}`, borderRadius: '16px', overflow: 'hidden' }}
                  onMouseEnter={e => !isOpen && (e.currentTarget.style.borderColor = guide.color + '66')}
                  onMouseLeave={e => !isOpen && (e.currentTarget.style.borderColor = '#1e293b')}>
                  <div onClick={() => setOpenGuide(isOpen ? null : guide.id)}
                    style={{ padding: '20px', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${guide.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={22} color={guide.color} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                        <div style={{ fontWeight: '700', fontSize: '15px' }}>{guide.title}</div>
                        {isOpen ? <ChevronUp size={16} color="#64748b" /> : <ChevronDown size={16} color="#64748b" />}
                      </div>
                      <div style={{ color: '#64748b', fontSize: '13px', marginTop: '4px' }}>{guide.desc}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '8px', color: '#475569', fontSize: '12px' }}>
                        <Clock size={11} /> {guide.time} read
                      </div>
                    </div>
                  </div>
                  {isOpen && (
                    <div style={{ padding: '0 20px 20px', animation: 'fadeIn 0.2s ease' }}>
                      <div style={{ borderTop: '1px solid #1e293b', paddingTop: '16px' }}>
                        {guide.steps.map((step, i) => (
                          <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: i < guide.steps.length - 1 ? '12px' : 0 }}>
                            <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: `${guide.color}22`, border: `1px solid ${guide.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '11px', fontWeight: '700', color: guide.color, marginTop: '1px' }}>
                              {i + 1}
                            </div>
                            <p style={{ margin: 0, fontSize: '13px', color: '#cbd5e1', lineHeight: '1.6' }}>{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Video tutorials placeholder */}
          <div style={{ marginTop: '32px', background: '#0d1225', border: '1px solid #1e293b', borderRadius: '16px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Video size={18} color="#7c3aed" />
              <h3 style={{ fontSize: '16px', fontWeight: '700', margin: 0 }}>Video Tutorials</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
              {[
                { title: 'Getting Started in 5 Minutes', duration: '5:12' },
                { title: 'How to Ace Behavioral Questions', duration: '8:44' },
                { title: 'Reading Your Analytics Report', duration: '4:30' },
                { title: 'Setting Up 2FA & Security', duration: '3:15' },
              ].map(({ title, duration }) => (
                <div key={title} style={{ background: '#080d1a', border: '1px solid #1e293b', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#334155'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}>
                  <div style={{ height: '100px', background: 'linear-gradient(135deg, #0f172a, #1e293b)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(124,58,237,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <PlayCircle size={24} color="#a855f7" />
                    </div>
                    <span style={{ position: 'absolute', bottom: '8px', right: '10px', fontSize: '11px', fontWeight: '700', color: '#64748b' }}>{duration}</span>
                  </div>
                  <div style={{ padding: '10px 12px', fontSize: '13px', fontWeight: '600', color: '#cbd5e1' }}>{title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* FAQ ─────────────────────────────────────────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {section === 'faq' && (
        <div className="help-section">
          <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '6px' }}>Frequently Asked Questions</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>{FAQ_ITEMS.length} answers across {FAQ_CATEGORIES.length - 1} categories</p>

          {/* Category filter */}
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', marginBottom: '20px' }}>
            {FAQ_CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setFaqCategory(cat)} style={{
                flexShrink: 0, padding: '7px 14px', borderRadius: '20px', border: 'none', cursor: 'pointer',
                background: faqCategory === cat ? 'rgba(124,58,237,0.25)' : '#0d1225',
                color: faqCategory === cat ? '#a855f7' : '#94a3b8',
                outline: faqCategory === cat ? '1px solid rgba(124,58,237,0.4)' : '1px solid #1e293b',
                fontSize: '13px', fontWeight: '600',
              }}>
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredFAQ.map((faq, i) => {
              const idx = FAQ_ITEMS.indexOf(faq)
              const isOpen = openFAQ === idx
              return (
                <div key={idx} className="faq-item"
                  style={{ background: '#0d1225', border: `1px solid ${isOpen ? 'rgba(124,58,237,0.4)' : '#1e293b'}`, borderRadius: '14px', overflow: 'hidden' }}>
                  <button onClick={() => setOpenFAQ(isOpen ? null : idx)}
                    style={{ width: '100%', background: 'none', border: 'none', padding: '16px 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', textAlign: 'left' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: '#7c3aed', marginRight: '8px' }}>{faq.category}</span>
                      <span style={{ fontSize: '15px', fontWeight: '600', color: '#e2e8f0' }}>{faq.q}</span>
                    </div>
                    {isOpen ? <ChevronUp size={16} color="#64748b" style={{ flexShrink: 0 }} /> : <ChevronDown size={16} color="#64748b" style={{ flexShrink: 0 }} />}
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 20px 20px', animation: 'fadeIn 0.2s ease' }}>
                      <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.7', margin: '0 0 16px' }}>{faq.a}</p>
                      {/* Feedback */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', color: '#475569' }}>Was this helpful?</span>
                        <button onClick={() => setFeedbackGiven(f => ({ ...f, [idx]: 'up' }))}
                          style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '8px', border: '1px solid', borderColor: feedbackGiven[idx] === 'up' ? '#10b981' : '#334155', background: feedbackGiven[idx] === 'up' ? 'rgba(16,185,129,0.1)' : 'transparent', color: feedbackGiven[idx] === 'up' ? '#10b981' : '#64748b', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>
                          <ThumbsUp size={12} /> Yes
                        </button>
                        <button onClick={() => setFeedbackGiven(f => ({ ...f, [idx]: 'down' }))}
                          style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '8px', border: '1px solid', borderColor: feedbackGiven[idx] === 'down' ? '#ef4444' : '#334155', background: feedbackGiven[idx] === 'down' ? 'rgba(239,68,68,0.1)' : 'transparent', color: feedbackGiven[idx] === 'down' ? '#ef4444' : '#64748b', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>
                          <ThumbsDown size={12} /> No
                        </button>
                        {feedbackGiven[idx] && <span style={{ fontSize: '12px', color: feedbackGiven[idx] === 'up' ? '#10b981' : '#94a3b8' }}>{feedbackGiven[idx] === 'up' ? 'Thanks!' : 'We\'ll improve this.'}</span>}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div style={{ marginTop: '24px', padding: '16px 20px', background: '#0d1225', border: '1px solid #1e293b', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ fontSize: '14px', color: '#94a3b8' }}>Can't find your answer?</div>
            <button onClick={() => setSection('contact')} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', border: 'none', color: 'white', padding: '9px 18px', borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <MessageSquare size={14} /> Contact Support
            </button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* SHORTCUTS ───────────────────────────────────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {section === 'shortcuts' && (
        <div className="help-section">
          <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '6px' }}>Keyboard Shortcuts</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>Work faster with {SHORTCUTS.length} built-in shortcuts</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {Array.from(new Set(SHORTCUTS.map(s => s.category))).map(cat => (
              <div key={cat}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <Hash size={14} color="#7c3aed" />
                  <h3 style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: '#a855f7', textTransform: 'uppercase', letterSpacing: '1px' }}>{cat}</h3>
                </div>
                <div style={{ background: '#0d1225', border: '1px solid #1e293b', borderRadius: '14px', overflow: 'hidden' }}>
                  {SHORTCUTS.filter(s => s.category === cat).map((s, i, arr) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 18px', borderBottom: i < arr.length - 1 ? '1px solid #1e293b' : 'none', gap: '12px' }}>
                      <span style={{ fontSize: '14px', color: '#cbd5e1' }}>{s.action}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                        {s.keys.map((k, ki) => (
                          <span key={ki} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <KbdKey k={k} />
                            {ki < s.keys.length - 1 && <span style={{ color: '#475569', fontSize: '11px' }}>+</span>}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '20px', padding: '14px 18px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)', borderRadius: '12px', display: 'flex', gap: '10px' }}>
            <Lightbulb size={16} color="#a855f7" style={{ flexShrink: 0, marginTop: '1px' }} />
            <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8', lineHeight: '1.6' }}>
              Sequential shortcuts like <KbdKey k="G" /> <KbdKey k="H" /> require pressing both keys within 500ms. Modifier shortcuts (<KbdKey k="Ctrl" />) are held simultaneously.
            </p>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* CONTACT ─────────────────────────────────────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {section === 'contact' && (
        <div className="help-section">
          <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '6px' }}>Contact Support</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>Our team typically responds within 4 hours on business days</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>

            {/* Contact channels */}
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '14px' }}>Get in touch</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                {[
                  { icon: Mail, label: 'General Support', value: 'support@aimockinterview.com', color: '#7c3aed' },
                  { icon: Mail, label: 'Billing', value: 'billing@aimockinterview.com', color: '#0ea5e9' },
                  { icon: Globe, label: 'Documentation', value: 'docs.aimockinterview.com', color: '#10b981' },
                ].map(({ icon: Icon, label, value, color }) => (
                  <div key={label} style={{ background: '#0d1225', border: '1px solid #1e293b', borderRadius: '12px', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={17} color={color} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '2px' }}>{label}</div>
                      <div style={{ fontSize: '13px', color: '#cbd5e1', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</div>
                    </div>
                    <button className="copy-btn" onClick={() => copyEmail(value)}
                      style={{ background: '#1e293b', border: 'none', borderRadius: '8px', padding: '6px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', color: '#94a3b8', fontSize: '12px', flexShrink: 0 }}>
                      {copiedKey === value ? <><Check size={12} color="#10b981" /> Copied</> : <><Copy size={12} /> Copy</>}
                    </button>
                  </div>
                ))}
              </div>

              {/* Response times */}
              <div style={{ background: '#0d1225', border: '1px solid #1e293b', borderRadius: '12px', padding: '16px' }}>
                <div style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px', color: '#94a3b8' }}>Response Times</div>
                {[
                  { type: 'Live Chat (Pro)', time: '< 10 min', color: '#10b981' },
                  { type: 'Email Support', time: '< 4 hours', color: '#0ea5e9' },
                  { type: 'Community Forum', time: '< 24 hours', color: '#f59e0b' },
                ].map(({ type, time, color }) => (
                  <div key={type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #1e293b' }}>
                    <span style={{ fontSize: '13px', color: '#94a3b8' }}>{type}</span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color }}>{time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '14px' }}>Send us a message</h3>
              {contactSent ? (
                <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '14px', padding: '32px', textAlign: 'center', animation: 'fadeIn 0.3s ease' }}>
                  <CheckCircle size={40} color="#10b981" style={{ margin: '0 auto 12px' }} />
                  <div style={{ fontWeight: '700', fontSize: '16px', marginBottom: '6px' }}>Message sent!</div>
                  <div style={{ color: '#64748b', fontSize: '14px' }}>We'll get back to you within 4 hours.</div>
                </div>
              ) : (
                <div style={{ background: '#0d1225', border: '1px solid #1e293b', borderRadius: '14px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ display: 'block', color: '#64748b', fontSize: '12px', marginBottom: '6px' }}>Name *</label>
                      <input value={contactForm.name} onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))}
                        placeholder="Your name" className="contact-input"
                        style={{ ...inputStyle, padding: '10px 12px' }}
                        onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#1e293b'} />
                    </div>
                    <div>
                      <label style={{ display: 'block', color: '#64748b', fontSize: '12px', marginBottom: '6px' }}>Email *</label>
                      <input value={contactForm.email} onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))}
                        type="email" placeholder="your@email.com" className="contact-input"
                        style={{ ...inputStyle, padding: '10px 12px' }}
                        onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#1e293b'} />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', color: '#64748b', fontSize: '12px', marginBottom: '6px' }}>Issue type</label>
                    <select value={contactForm.type} onChange={e => setContactForm(f => ({ ...f, type: e.target.value }))}
                      style={{ ...inputStyle, padding: '10px 12px', cursor: 'pointer' }}>
                      <option value="question">General Question</option>
                      <option value="bug">Bug Report</option>
                      <option value="billing">Billing Issue</option>
                      <option value="feature">Feature Request</option>
                      <option value="account">Account Problem</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', color: '#64748b', fontSize: '12px', marginBottom: '6px' }}>Subject</label>
                    <input value={contactForm.subject} onChange={e => setContactForm(f => ({ ...f, subject: e.target.value }))}
                      placeholder="Brief description" className="contact-input"
                      style={{ ...inputStyle, padding: '10px 12px' }}
                      onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#1e293b'} />
                  </div>

                  <div>
                    <label style={{ display: 'block', color: '#64748b', fontSize: '12px', marginBottom: '6px' }}>Message *</label>
                    <textarea value={contactForm.message} onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="Describe your issue in detail. Include any error messages you saw." rows={4} className="contact-input"
                      style={{ ...inputStyle, padding: '10px 12px', resize: 'vertical', minHeight: '100px' }}
                      onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#1e293b'} />
                  </div>

                  <button onClick={handleContactSubmit}
                    disabled={!contactForm.name || !contactForm.email || !contactForm.message}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      background: contactForm.name && contactForm.email && contactForm.message ? 'linear-gradient(135deg, #7c3aed, #a855f7)' : '#1e293b',
                      border: 'none', color: contactForm.name && contactForm.email && contactForm.message ? 'white' : '#475569',
                      padding: '12px 24px', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
                      cursor: contactForm.name && contactForm.email && contactForm.message ? 'pointer' : 'not-allowed',
                      transition: 'all 0.2s',
                    }}>
                    <Send size={15} /> Send Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* CHANGELOG ───────────────────────────────────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {section === 'changelog' && (
        <div className="help-section">
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '800', margin: '0 0 4px' }}>What's New</h2>
              <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>Latest updates, fixes, and improvements</p>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {(['all', 'major', 'minor', 'fix'] as const).map(f => (
                <button key={f} onClick={() => setChangelogFilter(f)} style={{
                  padding: '6px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                  background: changelogFilter === f ? 'rgba(124,58,237,0.25)' : '#0d1225',
                  color: changelogFilter === f ? '#a855f7' : '#64748b',
                  outline: changelogFilter === f ? '1px solid rgba(124,58,237,0.4)' : '1px solid #1e293b',
                  fontSize: '12px', fontWeight: '600', textTransform: 'capitalize',
                }}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Timeline line */}
            <div style={{ position: 'absolute', left: '15px', top: '12px', bottom: '12px', width: '2px', background: 'linear-gradient(to bottom, #7c3aed, #0ea5e9, #10b981)', opacity: 0.3, borderRadius: '2px' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {filteredChangelog.map((item, i) => {
                const typeConfig = {
                  major: { color: '#7c3aed', bg: 'rgba(124,58,237,0.15)', label: 'Major Release', icon: Star },
                  minor: { color: '#0ea5e9', bg: 'rgba(14,165,233,0.15)', label: 'Update', icon: Zap },
                  fix: { color: '#10b981', bg: 'rgba(16,185,129,0.15)', label: 'Bug Fix', icon: CheckCircle },
                }[item.type]
                const TypeIcon = typeConfig.icon
                return (
                  <div key={i} style={{ display: 'flex', gap: '16px' }}>
                    {/* Timeline dot */}
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: typeConfig.bg, border: `2px solid ${typeConfig.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1 }}>
                      <TypeIcon size={14} color={typeConfig.color} />
                    </div>

                    <div style={{ flex: 1, background: '#0d1225', border: `1px solid #1e293b`, borderRadius: '16px', padding: '18px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ fontSize: '17px', fontWeight: '800', color: '#e2e8f0' }}>v{item.version}</span>
                          <span style={{ fontSize: '11px', fontWeight: '700', padding: '2px 8px', borderRadius: '6px', background: typeConfig.bg, color: typeConfig.color }}>
                            {typeConfig.label}
                          </span>
                        </div>
                        <span style={{ fontSize: '12px', color: '#475569', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={11} /> {item.date}
                        </span>
                      </div>
                      <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {item.changes.map((change, ci) => (
                          <li key={ci} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: typeConfig.color, flexShrink: 0, marginTop: '7px' }} />
                            <span style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.5' }}>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
