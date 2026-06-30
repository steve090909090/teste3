import { useNavigate } from 'react-router-dom';

const LEVELS = [
  { id:1, title:'Ônibus em Pane', desc:'Use Python para desbloquear as portas e salvar os passageiros', emoji:'🚌', xp:100, locked:false, route:'/exercicio' },
  { id:2, title:'Em Desenvolvimento', desc:'Aguarde por mais conteúdo em breve', emoji:'🔒', xp:0, locked:true },
  { id:3, title:'Em Desenvolvimento', desc:'Aguarde por mais conteúdo em breve', emoji:'🔒', xp:0, locked:true },
  { id:4, title:'Em Desenvolvimento', desc:'Aguarde por mais conteúdo em breve', emoji:'🔒', xp:0, locked:true },
  { id:5, title:'Em Desenvolvimento', desc:'Aguarde por mais conteúdo em breve', emoji:'🔒', xp:0, locked:true },
];

export default function TrilhaPage({ user }) {
  const navigate = useNavigate();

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

      {/* Navbar */}
      <nav style={{ borderBottom:'1px solid rgba(255,255,255,0.06)', padding:'0 32px', height:'60px', display:'flex', alignItems:'center', gap:'16px', position:'relative', zIndex:10, flexShrink:0 }}>
        <button onClick={() => navigate('/')}
          style={{ background:'none', border:'none', color:'rgba(255,255,255,0.4)', cursor:'pointer', fontSize:'1.1rem', padding:'4px', transition:'color 0.2s' }}
          onMouseEnter={e => e.target.style.color='#a855f7'}
          onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.4)'}>←</button>
        <div style={{ width:'1px', height:'20px', background:'rgba(255,255,255,0.08)' }} />
        <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
          <div style={{ width:'24px', height:'24px', background:'linear-gradient(135deg,#6d28d9,#7c3aed)', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'11px' }}>⚡</div>
          <span style={{ color:'white', fontWeight:'700', fontSize:'0.95rem' }}>Trilha Dev</span>
        </div>
        <span style={{ color:'rgba(255,255,255,0.2)', fontSize:'0.82rem' }}>/ Python</span>
      </nav>

      {/* Conteúdo */}
      <div style={{ padding:'48px 32px 60px', maxWidth:'640px', width:'100%', margin:'0 auto', boxSizing:'border-box', position:'relative', zIndex:10 }}>
        <h1 style={{ color:'white', fontSize:'1.6rem', fontWeight:'800', margin:'0 0 8px', letterSpacing:'-0.5px' }}>Trilha Python 🐍</h1>
        <p style={{ color:'rgba(255,255,255,0.35)', fontSize:'0.88rem', margin:'0 0 32px' }}>
          Resolva desafios reais e ganhe XP a cada nível completado.
        </p>

        <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
          {LEVELS.map((level) => (
            <div key={level.id}
              onClick={() => { if (!level.locked && level.route) navigate(level.route); }}
              style={{
                background: level.locked ? 'rgba(255,255,255,0.01)' : 'rgba(109,40,217,0.08)',
                border: level.locked ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(139,92,246,0.3)',
                borderRadius:'16px', padding:'20px 24px',
                display:'flex', alignItems:'center', gap:'16px',
                cursor: level.locked ? 'default' : 'pointer',
                transition:'all 0.2s', opacity: level.locked ? 0.45 : 1,
              }}
              onMouseEnter={e => { if (!level.locked) { e.currentTarget.style.background='rgba(109,40,217,0.15)'; e.currentTarget.style.borderColor='rgba(168,85,247,0.5)'; e.currentTarget.style.transform='translateY(-1px)'; }}}
              onMouseLeave={e => { if (!level.locked) { e.currentTarget.style.background='rgba(109,40,217,0.08)'; e.currentTarget.style.borderColor='rgba(139,92,246,0.3)'; e.currentTarget.style.transform='translateY(0)'; }}}
            >
              <div style={{ width:'44px', height:'44px', borderRadius:'12px', background: level.locked ? 'rgba(255,255,255,0.03)' : 'rgba(109,40,217,0.3)', border: level.locked ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(139,92,246,0.4)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.3rem', flexShrink:0 }}>
                {level.emoji}
              </div>

              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'3px' }}>
                  <span style={{ color: level.locked ? 'rgba(255,255,255,0.25)' : 'white', fontWeight:'700', fontSize:'0.95rem' }}>
                    {level.locked ? 'Em Desenvolvimento' : level.title}
                  </span>
                  {level.locked && (
                    <span style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'50px', padding:'2px 8px', fontSize:'0.65rem', color:'rgba(255,255,255,0.25)', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.5px' }}>
                      Em breve
                    </span>
                  )}
                </div>
                <p style={{ color:'rgba(255,255,255,0.25)', fontSize:'0.8rem', margin:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                  {level.desc}
                </p>
              </div>

              {level.locked ? (
                <span style={{ color:'rgba(255,255,255,0.12)', fontSize:'1rem', flexShrink:0 }}>🔒</span>
              ) : (
                <div style={{ flexShrink:0, textAlign:'right' }}>
                  <div style={{ background:'rgba(109,40,217,0.25)', border:'1px solid rgba(139,92,246,0.3)', borderRadius:'8px', padding:'4px 10px' }}>
                    <span style={{ color:'#a855f7', fontSize:'0.78rem', fontWeight:'700' }}>+{level.xp} XP</span>
                  </div>
                  <span style={{ color:'rgba(255,255,255,0.2)', fontSize:'0.7rem', marginTop:'4px', display:'block' }}>→</span>
                </div>
              )}
            </div>
          ))}

          <div style={{ background:'rgba(109,40,217,0.04)', border:'1px dashed rgba(139,92,246,0.15)', borderRadius:'14px', padding:'18px 24px', textAlign:'center', marginTop:'8px' }}>
            <p style={{ color:'rgba(255,255,255,0.2)', fontSize:'0.82rem', margin:0, lineHeight:1.6 }}>
              Novos níveis chegando em breve.<br />
              <span style={{ color:'rgba(139,92,246,0.45)' }}>Complete o Nível 1 para desbloquear o próximo.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
