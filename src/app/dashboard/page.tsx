import { auth, signOut } from '@/auth';
import { redirect } from 'next/navigation';
import Image from 'next/image';

export default async function DashboardPage() {
  const session = await auth();

  // Protect the route
  if (!session?.user) {
    redirect('/');
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Header */}
      <header style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="text-gradient">✨ AutoSub AI</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="user-profile-text" style={{ textAlign: 'right' }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: '1rem', lineHeight: '1.2' }}>{session.user.name}</p>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem' }}>{session.user.email}</p>
          </div>
          
          {session.user.image ? (
            <Image 
              src={session.user.image} 
              alt={session.user.name || 'Profile'} 
              width={40} 
              height={40} 
              style={{ borderRadius: '50%', border: '2px solid var(--primary)' }}
            />
          ) : (
            <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               {session.user.name?.[0] || 'U'}
            </div>
          )}
          
          <form action={async () => {
            'use server';
            await signOut({ redirectTo: '/' });
          }}>
            <button 
              type="submit" 
              className="btn-signout"
            >
              ออกจากระบบ
            </button>
          </form>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="container" style={{ flex: 1, paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>ยินดีต้อนรับกลับมา, <span className="text-gradient-secondary">{session.user.name?.split(' ')[0]}!</span> 👋</h1>
          <p style={{ color: '#94a3b8', fontSize: '1.125rem' }}>เตรียมวิดีโอของคุณให้พร้อมสำหรับการสร้างซับไตเติลอัตโนมัติ</p>
        </div>

        <div className="glass-card" style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '6rem 2rem',
          borderStyle: 'dashed',
          borderWidth: '2px',
          borderColor: 'rgba(59, 130, 246, 0.3)',
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}
        >
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'var(--primary-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
            opacity: 0.9
          }}>
            <svg width="40" height="40" fill="none" stroke="white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>คลิกเพื่ออัปโหลดวิดีโอ</h2>
          <p style={{ color: '#94a3b8' }}>รองรับไฟล์ MP4, MOV ขนาดไม่เกิน 500MB</p>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '1rem' }}>(ฟีเจอร์นี้อยู่ในระหว่างการพัฒนา)</p>
        </div>

        <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
           <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#3b82f6' }}>⚡</span> วิดีโอล่าสุด
              </h3>
              <p style={{ color: '#64748b', textAlign: 'center', padding: '2rem 0' }}>ยังไม่มีวิดีโอถูกอัปโหลด</p>
           </div>
           <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#10b981' }}>📈</span> สถิติการใช้งาน
              </h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                 <span style={{ color: '#94a3b8' }}>โควต้าใช้งานคงเหลือ</span>
                 <span style={{ fontWeight: 600 }}>10 นาที</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0' }}>
                 <span style={{ color: '#94a3b8' }}>วิดีโอที่เสร็จสมบูรณ์</span>
                 <span style={{ fontWeight: 600 }}>0 ไฟล์</span>
              </div>
           </div>
        </div>
      </div>
    </main>
  );
}
