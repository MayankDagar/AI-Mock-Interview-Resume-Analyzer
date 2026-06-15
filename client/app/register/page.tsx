'use client'

import { useForm } from 'react-hook-form'
import Link from 'next/link'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Bot, Mail, Lock, Eye, EyeOff, UserPlus, User, LogIn } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  const { register, handleSubmit } = useForm()

  const onSubmit = async (data: any) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    try {
      const response = await axios.post('http://localhost:8000/api/auth/register', data)
      localStorage.setItem('token', response.data.token)
      toast.success('Account Created')
      window.location.href = '/dashboard'
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Registration failed. Please try again.'
      toast.error(message)
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at top right, #0d1b3e 0%, #0a0b1a 40%, #1a0533 100%)',
      color: 'white', display: 'flex', flexDirection: 'column'
    }}>

      {/* Navbar */}
      <header style={{ borderBottom: '1px solid #1e293b', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'white' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #9333ea, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={20} />
          </div>
          <span style={{ fontSize: '18px', fontWeight: '700' }}>
            AI Mock <span style={{ color: '#a855f7' }}>Interview</span>
          </span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: '#94a3b8', fontSize: '15px' }}>Already have an account?</span>
          <Link href="/login" style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #475569', borderRadius: '12px', padding: '8px 20px', color: 'white', textDecoration: 'none', fontSize: '15px', fontWeight: '600' }}>
            <LogIn size={18} /> Login
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{
          width: '100%', maxWidth: '640px',
          background: 'rgba(15, 20, 40, 0.85)', border: '1px solid #1e293b',
          borderRadius: '24px', padding: '48px', backdropFilter: 'blur(12px)',
          boxShadow: '0 25px 80px rgba(0,0,0,0.5)'
        }}>

          <h1 style={{
            fontSize: '48px', fontWeight: '900', textAlign: 'center',
            background: 'linear-gradient(90deg, #c084fc, #60a5fa)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px'
          }}>
            Create Account
          </h1>
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '16px', marginBottom: '36px' }}>
            Start your AI-powered interview preparation
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Name */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: '14px', marginBottom: '8px' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input type="text" placeholder="Enter your name"
                  {...register('name', { required: true })}
                  style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', padding: '16px 16px 16px 48px', fontSize: '16px', color: 'white', outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = '#334155'} />
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: '14px', marginBottom: '8px' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input type="email" placeholder="Enter your email"
                  {...register('email', { required: true })}
                  style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', padding: '16px 16px 16px 48px', fontSize: '16px', color: 'white', outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = '#334155'} />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: '14px', marginBottom: '8px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input type={showPassword ? 'text' : 'password'} placeholder="Create a password"
                  {...register('password', { required: true })}
                  style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', padding: '16px 48px 16px 48px', fontSize: '16px', color: 'white', outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = '#334155'} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom: '32px' }}>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: '14px', marginBottom: '8px' }}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input type={showPassword ? 'text' : 'password'} placeholder="Confirm your password"
                  {...register('confirmPassword', { required: true })}
                  style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', padding: '16px 48px 16px 48px', fontSize: '16px', color: 'white', outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = '#334155'} />
              </div>
            </div>

            {/* Register Button */}
            <button type="submit" className="register-submit-btn" style={{
              width: '100%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
              border: 'none', borderRadius: '12px', padding: '18px', fontSize: '18px', fontWeight: '700',
              color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              boxShadow: '0 8px 30px rgba(124,58,237,0.4)', marginBottom: '24px'
            }}>
              <UserPlus size={22} /> Create Account
            </button>

            {/* OR Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ flex: 1, height: '1px', background: '#1e293b' }} />
              <span style={{ color: '#64748b', fontSize: '14px' }}>OR</span>
              <div style={{ flex: 1, height: '1px', background: '#1e293b' }} />
            </div>

            {/* GitHub Button */}
            <button type="button" className="github-btn"
              onClick={() => window.location.href = 'http://localhost:8000/api/auth/github'}
              style={{
                width: '100%', background: 'transparent', border: '1px solid #334155', borderRadius: '12px',
                padding: '16px', fontSize: '16px', fontWeight: '600', color: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '28px'
              }}>
              <svg height="20" width="20" viewBox="0 0 16 16" fill="white">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
              </svg>
              Continue with GitHub
            </button>

          </form>

          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '15px' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: '#a855f7', fontWeight: '700', textDecoration: 'none' }}>Login</Link>
          </p>

        </div>
      </div>

      <style>{`
        .register-submit-btn {
          transition: all 0.3s ease;
        }
        .register-submit-btn:hover {
          opacity: 0.9;
          transform: scale(1.01);
          box-shadow: 0 0 24px rgba(124,58,237,0.6), 0 0 48px rgba(168,85,247,0.3) !important;
        }
        .github-btn {
          transition: all 0.3s ease;
        }
        .github-btn:hover {
          border-color: #a855f7 !important;
          background: rgba(124,58,237,0.1) !important;
          box-shadow: 0 0 20px rgba(124,58,237,0.4), 0 0 40px rgba(124,58,237,0.2);
          transform: scale(1.02);
        }
        input::placeholder {
          color: #475569;
        }
      `}</style>

    </main>
  )
}