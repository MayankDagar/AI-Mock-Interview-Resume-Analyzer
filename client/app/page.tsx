import Link from 'next/link'
import { Bot, LogIn, UserPlus } from 'lucide-react'

export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#0a0b1a', color: 'white', overflow: 'hidden' }}>

      {/* Navbar */}
      <header style={{ borderBottom: '1px solid #1e293b' }}>
        <nav style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #9333ea, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Bot size={22} />
            </div>
            <span style={{ fontSize: '20px', fontWeight: '700' }}>
              AI Mock <span style={{ color: '#a855f7' }}>Interview</span>
            </span>
          </div>

          {/* Nav Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '40px', marginLeft: 'auto', marginRight: '40px' }}>
            {['Features', 'How It Works', 'Benefits', 'Testimonials'].map(link => (
              <a key={link} href="#" className="nav-link">
                {link}
              </a>
            ))}
          </div>

          {/* Get Started */}
          <button className="get-started-btn">
            Get Started
          </button>
        </nav>
      </header>

      {/* Hero */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 24px',
        minHeight: 'calc(100vh - 74px)'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>

          {/* Heading */}
          <h1 style={{
            fontSize: 'clamp(60px, 8vw, 100px)',
            fontWeight: '900',
            lineHeight: '1.1',
            background: 'linear-gradient(90deg, #c084fc, #60a5fa, #22d3ee)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '32px'
          }}>
            AI Mock Interview
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '22px',
            color: '#94a3b8',
            lineHeight: '1.7',
            maxWidth: '700px',
            margin: '0 auto 56px'
          }}>
            Practice interviews, analyze resumes, improve skills,
            and prepare for placements with AI-powered feedback.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
            <Link href="/login" className="login-btn" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px',
              background: 'linear-gradient(135deg, #7c3aed, #d946ef)',
              color: 'white', textDecoration: 'none',
              padding: '24px 64px', borderRadius: '20px',
              fontSize: '24px', fontWeight: '700',
              boxShadow: '0 20px 60px rgba(124,58,237,0.4)',
              width: '320px'
            }}>
              <LogIn size={28} />
              Login
            </Link>

            <Link href="/register" className="register-btn" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px',
              border: '2px solid #475569',
              color: 'white', textDecoration: 'none',
              padding: '24px 64px', borderRadius: '20px',
              fontSize: '24px', fontWeight: '700',
              width: '320px'
            }}>
              <UserPlus size={28} />
              Register
            </Link>
          </div>

        </div>
      </section>

      <style>{`
        .nav-link {
          color: #94a3b8;
          text-decoration: none;
          font-size: 16px;
          transition: color 0.2s;
        }
        .nav-link:hover {
          color: white;
        }
        .get-started-btn {
          background-color: #7c3aed;
          border: none;
          color: white;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          padding: 10px 24px;
        }
        .get-started-btn:hover {
          background-color: #6d28d9;
        }
        .login-btn {
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .login-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 25px 70px rgba(124, 58, 237, 0.6);
        }
        .register-btn {
          transition: border-color 0.2s, background-color 0.2s;
        }
        .register-btn:hover {
          border-color: #a855f7;
          background-color: #1e1b4b;
        }
      `}</style>  

    </main>
  )
}