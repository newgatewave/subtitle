'use client';

import { useState, useEffect } from 'react';
import SubtitleDemo from '@/components/SubtitleDemo';
import { signIn, useSession } from 'next-auth/react';

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleGoogleSignIn = () => {
    signIn('google', { callbackUrl: '/dashboard' });
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero container">
        <h1 className="hero-title">
          <span className="text-gradient">บอกลาการทำซับไตเติลที่แสนน่าเบื่อ!</span>
          <br />สร้างซับไตเติลแบบคำต่อคำอัตโนมัติได้ในพริบตา
        </h1>
        <p className="hero-subtitle">
          เครื่องมือที่จะช่วยให้คอนเทนต์ครีเอเตอร์ประหยัดเวลา ไม่ต้องนั่งพิมพ์ซับไตเติลทีละคำอีกต่อไป
        </p>
        
        <div style={{ marginBottom: '2rem' }}>
          <a href="#cta" className="btn btn-primary">
            ทดลองใช้งานฟรี 7 วัน!
          </a>
        </div>

        <div className="glass-card" style={{ maxWidth: '800px', width: '100%', padding: '3rem' }}>
          <p style={{ color: '#94a3b8', fontSize: '1.25rem' }}>ตัวอย่างการแสดงผล</p>
          <SubtitleDemo />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="features-header">
          <h2 className="features-title text-gradient-secondary">ฟีเจอร์เด่นของเรา</h2>
          <p style={{ color: '#94a3b8', fontSize: '1.25rem' }}>ช่วยให้วิดีโอของคุณโดดเด่นสะดุดตา และประหยัดเวลาขึ้น 10 เท่า</p>
        </div>

        <div className="features-grid">
          <div className="glass-card">
            <div className="feature-icon-wrapper">🚀</div>
            <h3 className="feature-title">ความรวดเร็วขั้นสุด</h3>
            <p className="feature-desc">
              อัปโหลดวิดีโอของคุณ แล้วปล่อยให้ AI สร้างซับไตเติลวิดีโอให้เสร็จได้ภายใน 40 วินาที อย่างแม่นยำ
            </p>
          </div>

          <div className="glass-card">
            <div className="feature-icon-wrapper">⏱️</div>
            <h3 className="feature-title">ปรับแต่งจังหวะการอ่าน</h3>
            <p className="feature-desc">
              เลือกจังหวะที่ลงตัวที่สุด กำหนดให้ซับไตเติลแสดงผลทีละ 1 คำ, 2 คำ หรือ 4 คำ เพื่อดึงดูดผู้ชมให้หยุดดู
            </p>
          </div>

          <div className="glass-card">
            <div className="feature-icon-wrapper">🎨</div>
            <h3 className="feature-title">ดึงดูดสายตาด้วยสีสัน</h3>
            <p className="feature-desc">
              สามารถกำหนดสีของข้อความได้แบบทีละคำ เพื่อเน้นย้ำจุดสำคัญ ถ่ายทอดอารมณ์ และทำให้วิดีโอโดดเด่นยิ่งขึ้น
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="cta" className="cta-section container">
        <div className="cta-box">
          <h2 className="cta-title">พร้อมที่จะเปลี่ยนการทำคลิปของคุณหรือยัง?</h2>
          <p style={{ fontSize: '1.25rem', color: '#cbd5e1', marginBottom: '3rem' }}>
            รับส่วนลดสุดพิเศษเมื่อลงทะเบียนล่วงหน้าวันนี้! (คอมเมนต์คำว่า "คลิป" ใต้วิดีโอของเราเพื่อรับสิทธิพิเศษเพิ่มเติม)
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
            <button 
              onClick={handleGoogleSignIn} 
              className="btn"
              style={{
                backgroundColor: 'white',
                color: '#1f2937',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem 2.5rem',
                fontSize: '1.25rem',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Get Started with Google
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
