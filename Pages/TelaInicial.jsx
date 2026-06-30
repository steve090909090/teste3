import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from '../api/auth';
import { getUserProgress } from '../api/user';

export default function HomePage({ user }) {
  const navigate = useNavigate();
  const [xp, setXP]           = useState(0);
  const [level, setLevel]     = useState(1);
  const [loading, setLoading] = useState(true);

  const XP_PER_LEVEL = 500;
  const xpProgress   = xp % XP_PER_LEVEL;
  const xpPercent    = Math.min((xpProgress / XP_PER_LEVEL) * 100, 100);
  const avatar       = user?.displayName?.[0]?.toUpperCase() ?? 'U';

  useEffect(() => {
    let ok = true;
    getUserProgress(user.uid)
      .then(p => { if (ok) { setXP(p.xp ?? 0); setLevel(p.level ?? 1); } })
      .catch(console.error)
      .finally(() => { if (ok) setLoading(false); });
    return () => { ok = false; };
  }, [user.uid]);

  const handleLogout = async () => { await signOut(); navigate('/login'); };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#0d0020 0%,#1a0040 50%,#0a001a 100%)',
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif",
      display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Glow */}
      <div style={{ position:'fixed', top:'10%', left:'15%', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle,rgba(109,40,217,0.2) 0%,transparent 70%)', filter:'blur(60px)', pointerEvents:'none', zIndex:0 }} />
      <div style={{ position:'fixed', bottom:'10%', right:'10%', width:'350px', height:'350px', borderRadius:'50%', background:'radial-gradient(circle,rgba(139,92,246,0.15) 0%,transparent 70%)', filter:'blur(60px)', pointerEvents:'none', zIndex:0 }} />
      {/* Grid */}
      <div style={{ position:'fixed', inset:0, backgroundImage:'linear-gradient(rgba(139,92,246,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,0.03) 1px,transparent 1px)', backgroundSize:'40px 40px', pointerEvents:'none', zIndex:0 }} />

      {/* NAVBAR */}
      <nav style={{ borderBottom:'1px solid rgba(255,255,255,0.06)', padding:'0 24px', height:'56px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'relative', zIndex:10, flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
          <div style={{ width:'26px', height:'26px', background:'linear-gradient(135deg,#6d28d9,#7c3aed)', borderRadius:'7px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px' }}>⚡</div>
          <span style={{ color:'white', fontWeight:'800', fontSize:'0.95rem', letterSpacing:'-0.3px' }}>Trilha Dev</span>
        </div>
        <button onClick={handleLogout}
          style={{ background:'none', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'8px', color:'rgba(255,255,255,0.4)', padding:'5px 12px', fontSize:'0.78rem', cursor:'pointer', transition:'all 0.2s' }}
          onMouseEnter={e=>{ e.target.style.borderColor='rgba(139,92,246,0.5)'; e.target.style.color='white'; }}
          onMouseLeave={e=>{ e.target.style.borderColor='rgba(255,255,255,0.08)'; e.target.style.color='rgba(255,255,255,0.4)'; }}>
          Sair
        </button>
      </nav>

      {/* CONTEÚDO */}
      <div style={{ flex:1, padding:'24px', maxWidth:'960px', width:'100%', margin:'0 auto', boxSizing:'border-box', position:'relative', zIndex:10 }}>

        {/* Perfil — topo esquerdo */}
        <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'24px', flexWrap:'wrap' }}>
          <div style={{ width:'52px', height:'52px', borderRadius:'14px', flexShrink:0, background:'linear-gradient(135deg,#6d28d9,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.4rem', fontWeight:'800', color:'white', boxShadow:'0 6px 20px rgba(109,40,217,0.5)' }}>
            {avatar}
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap' }}>
              <h1 style={{ color:'white', fontWeight:'700', fontSize:'1.05rem', margin:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                {user?.displayName ?? 'Usuário'}
              </h1>
              <span style={{ background:'rgba(109,40,217,0.25)', border:'1px solid rgba(139,92,246,0.35)', borderRadius:'6px', padding:'2px 9px', fontSize:'0.72rem', color:'#a855f7', fontWeight:'700', whiteSpace:'nowrap' }}>
                Nível {level}
              </span>
            </div>
            <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.78rem', margin:'2px 0 0', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
              {user?.email}
            </p>
          </div>

        </div>

        {/* Barra de XP */}
        {loading ? (
          <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'28px' }}>
            <div style={{ flex:1, height:'8px', background:'rgba(255,255,255,0.05)', borderRadius:'99px' }} />
            <div style={{ width:'24px', height:'24px', borderRadius:'50%', border:'3px solid rgba(139,92,246,0.3)', borderTopColor:'#7c3aed', animation:'spin 0.8s linear infinite' }} />
          </div>
        ) : (
          <div style={{ marginBottom:'28px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
              <span style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.72rem' }}>Progresso nível {level}</span>
              <span style={{ color:'rgba(139,92,246,0.7)', fontSize:'0.72rem', fontWeight:'600' }}>
                {xpProgress} / {XP_PER_LEVEL} XP · faltam {XP_PER_LEVEL - xpProgress} para nível {level + 1}
              </span>
            </div>
            <div style={{ width:'100%', height:'8px', background:'rgba(255,255,255,0.05)', borderRadius:'99px', overflow:'hidden' }}>
              <div style={{ height:'100%', borderRadius:'99px', background:'linear-gradient(90deg,#6d28d9,#a855f7)', width:`${xpPercent}%`, transition:'width 0.8s ease', boxShadow:'0 0 10px rgba(168,85,247,0.5)' }} />
            </div>
          </div>
        )}

        {/* Divisor */}
        <div style={{ height:'1px', background:'rgba(255,255,255,0.05)', marginBottom:'24px' }} />

        {/* Cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:'14px' }}>
          <button onClick={() => navigate('/trilha')}
            style={{ background:'rgba(109,40,217,0.1)', border:'1px solid rgba(139,92,246,0.25)', borderRadius:'16px', padding:'22px', textAlign:'left', cursor:'pointer', transition:'all 0.2s', display:'flex', flexDirection:'column', gap:'10px' }}
            onMouseEnter={e=>{ e.currentTarget.style.background='rgba(109,40,217,0.2)'; e.currentTarget.style.borderColor='rgba(168,85,247,0.5)'; e.currentTarget.style.transform='translateY(-2px)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='rgba(109,40,217,0.1)'; e.currentTarget.style.borderColor='rgba(139,92,246,0.25)'; e.currentTarget.style.transform='translateY(0)'; }}>
            <div>
              <p style={{ color:'white', fontWeight:'700', fontSize:'0.95rem', margin:'0 0 4px' }}>Continuar trilha</p>
              <p style={{ color:'rgba(255,255,255,0.35)', fontSize:'0.8rem', margin:0 }}>Python — Nível {level}</p>
            </div>
            <div style={{ background:'#7c3aed', borderRadius:'8px', padding:'7px 16px', alignSelf:'flex-start', color:'white', fontWeight:'700', fontSize:'0.8rem', boxShadow:'0 0 16px rgba(109,40,217,0.5)' }}>
              Ir para trilha →
            </div>
          </button>

          <div style={{ background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'16px', padding:'22px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
            {[['Nível', level],['XP Total', xp],['Trilha','Python'],['Status', xp >= 100 ? 'Ativo' : 'Iniciante']].map(([label, val]) => (
              <div key={label}>
                <p style={{ color:'rgba(255,255,255,0.25)', fontSize:'0.68rem', margin:'0 0 3px', textTransform:'uppercase', letterSpacing:'0.6px' }}>{label}</p>
                <p style={{ color:'white', fontWeight:'700', fontSize:'0.95rem', margin:0 }}>{val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}