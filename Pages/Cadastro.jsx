import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signUp } from '../api/auth';

const getError = (code) => ({
  'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
  'auth/invalid-email':        'E-mail inválido.',
  'auth/weak-password':        'Senha fraca. Use pelo menos 6 caracteres.',
  'auth/network-request-failed':'Sem conexão.',
}[code] ?? 'Erro ao criar conta. Tente novamente.');

export default function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try { await signUp(name, email, password); navigate('/'); }
    catch (err) { setError(getError(err.code)); }
    finally { setLoading(false); }
  };

  const inputStyle = {
    width:'100%', padding:'13px 16px', boxSizing:'border-box',
    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)',
    borderRadius:'12px', color:'white', fontSize:'0.92rem', outline:'none', transition:'border-color 0.2s',
  };
  const labelStyle = {
    display:'block', color:'rgba(255,255,255,0.5)', fontSize:'0.75rem',
    fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.8px', marginBottom:'8px',
  };

  return (
    <div style={{ display:'flex', minHeight:'100vh', fontFamily:"'Inter','Segoe UI',system-ui,sans-serif" }}>

      {/* ── ESQUERDA — VISUAL (mesmo fundo do login) ── */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg,#0d0020 0%,#1a0040 50%,#0a001a 100%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }} className="reg-visual">
        {/* Glow */}
        <div style={{ position:'absolute', top:'20%', right:'20%', width:'280px', height:'280px', borderRadius:'50%', background:'radial-gradient(circle,rgba(109,40,217,0.25) 0%,transparent 70%)', filter:'blur(50px)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:'20%', left:'15%', width:'250px', height:'250px', borderRadius:'50%', background:'radial-gradient(circle,rgba(139,92,246,0.18) 0%,transparent 70%)', filter:'blur(50px)', pointerEvents:'none' }} />
        {/* Grid */}
        <div style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(139,92,246,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,0.03) 1px,transparent 1px)', backgroundSize:'40px 40px', pointerEvents:'none' }} />

        <div style={{ position:'relative', zIndex:2, textAlign:'center', padding:'0 40px' }}>
          <div style={{ fontSize:'3.5rem', marginBottom:'20px' }}>🐍</div>
          <h2 style={{ color:'white', fontSize:'1.8rem', fontWeight:'800', margin:'0 0 12px', letterSpacing:'-0.5px' }}>
            Aprenda Python<br />de verdade
          </h2>
          <p style={{ color:'rgba(255,255,255,0.35)', lineHeight:1.7, fontSize:'0.9rem', maxWidth:'280px', margin:'0 auto 32px' }}>
            Exercícios práticos, histórias interativas e progressão real de nível.
          </p>
          {['Exercícios baseados em situações reais','Sistema de XP e níveis','Trilha de Python do zero ao avançado'].map((t, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'12px', textAlign:'left' }}>
              <div style={{ width:'18px', height:'18px', borderRadius:'50%', background:'rgba(109,40,217,0.4)', border:'1px solid rgba(139,92,246,0.4)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:'10px', color:'#a855f7' }}>✓</div>
              <span style={{ color:'rgba(255,255,255,0.45)', fontSize:'0.85rem' }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── DIREITA — FORMULÁRIO (fundo preto igual ao login) ── */}
      <div style={{ flex:'0 0 420px', display:'flex', flexDirection:'column', justifyContent:'center', padding:'60px 48px', background:'#000' }} className="reg-form-side">
        <div style={{ marginBottom:'40px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
            <div style={{ width:'32px', height:'32px', background:'linear-gradient(135deg,#6d28d9,#7c3aed)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px' }}>⚡</div>
            <span style={{ color:'white', fontWeight:'800', fontSize:'1.15rem', letterSpacing:'-0.5px' }}>Trilha Dev</span>
          </div>
        </div>

        <h1 style={{ color:'white', fontSize:'1.75rem', fontWeight:'700', margin:'0 0 6px', letterSpacing:'-0.5px' }}>Criar conta grátis</h1>
        <p style={{ color:'rgba(255,255,255,0.35)', fontSize:'0.88rem', margin:'0 0 32px' }}>Comece sua jornada em Python hoje</p>

        {error && (
          <div style={{ background:'rgba(239,68,68,0.08)', border:'1px solid rgba(239,68,68,0.25)', color:'#fca5a5', borderRadius:'10px', padding:'11px 14px', fontSize:'0.82rem', marginBottom:'20px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
          <div>
            <label style={labelStyle}>Nome completo</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Seu nome" style={inputStyle}
              onFocus={e => e.target.style.borderColor='rgba(139,92,246,0.7)'}
              onBlur={e  => e.target.style.borderColor='rgba(255,255,255,0.1)'} />
          </div>
          <div>
            <label style={labelStyle}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="seu@email.com" style={inputStyle}
              onFocus={e => e.target.style.borderColor='rgba(139,92,246,0.7)'}
              onBlur={e  => e.target.style.borderColor='rgba(255,255,255,0.1)'} />
          </div>
          <div>
            <label style={labelStyle}>Senha</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} placeholder="Mínimo 6 caracteres" style={inputStyle}
              onFocus={e => e.target.style.borderColor='rgba(139,92,246,0.7)'}
              onBlur={e  => e.target.style.borderColor='rgba(255,255,255,0.1)'} />
          </div>

          <button type="submit" disabled={loading} style={{
            padding:'14px', marginTop:'4px',
            background: loading ? 'rgba(109,40,217,0.35)' : '#7c3aed',
            border:'none', borderRadius:'12px', color:'white',
            fontWeight:'700', fontSize:'0.92rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition:'all 0.2s', boxShadow:'0 0 24px rgba(109,40,217,0.35)',
          }}
            onMouseEnter={e => { if (!loading) { e.target.style.background='#6d28d9'; e.target.style.boxShadow='0 0 32px rgba(109,40,217,0.55)'; }}}
            onMouseLeave={e => { e.target.style.background='#7c3aed'; e.target.style.boxShadow='0 0 24px rgba(109,40,217,0.35)'; }}>
            {loading ? 'Criando conta...' : 'Criar conta grátis'}
          </button>
        </form>

        <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.83rem', textAlign:'center', marginTop:'28px' }}>
          Já tem conta?{' '}
          <Link to="/login" style={{ color:'#a855f7', fontWeight:'600', textDecoration:'none' }}>Entrar</Link>
        </p>
      </div>

      <style>{`
        input::placeholder { color: rgba(255,255,255,0.2) !important; }
        @media (max-width: 768px) {
          .reg-visual    { display: none !important; }
          .reg-form-side { flex: 1 !important; padding: 40px 28px !important; }
        }
      `}</style>
    </div>
  );
}
