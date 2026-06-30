import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signIn } from '../api/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const getError = (code) => ({
    'auth/user-not-found':        'Usuário não encontrado.',
    'auth/wrong-password':        'Senha incorreta.',
    'auth/invalid-credential':    'Email ou senha incorretos.',
    'auth/invalid-email':         'E-mail inválido.',
    'auth/too-many-requests':     'Muitas tentativas. Aguarde.',
    'auth/network-request-failed':'Sem conexão.',
  }[code] ?? 'Erro ao entrar. Tente novamente.');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try { await signIn(email, password); navigate('/'); }
    catch (err) { setError(getError(err.code)); }
    finally { setLoading(false); }
  };

  const inputStyle = {
    width: '100%', padding: '13px 16px', boxSizing: 'border-box',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px', color: 'white',
    fontSize: '0.92rem', outline: 'none', transition: 'border-color 0.2s',
  };

  const labelStyle = {
    display: 'block', color: 'rgba(255,255,255,0.5)',
    fontSize: '0.75rem', fontWeight: '600',
    textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '8px',
  };

  return (
    <div style={{
      display: 'flex', minHeight: '100vh',
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif",
      background: '#000',
    }}>

      {/* ── ESQUERDA — FORMULÁRIO ── */}
      <div style={{
        flex: '0 0 420px', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '60px 48px',
        background: '#000', position: 'relative', zIndex: 2,
      }} className="form-side">

        {/* Logo */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px', height: '32px',
              background: 'linear-gradient(135deg,#6d28d9,#7c3aed)',
              borderRadius: '8px', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '15px',
            }}>⚡</div>
            <span style={{ color: 'white', fontWeight: '800', fontSize: '1.15rem', letterSpacing: '-0.5px' }}>
              Trilha Dev
            </span>
          </div>
        </div>

        <h1 style={{ color: 'white', fontSize: '1.75rem', fontWeight: '700', margin: '0 0 6px', letterSpacing: '-0.5px' }}>
          Bem-vindo de volta
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.88rem', margin: '0 0 36px' }}>
          Entre na sua conta para continuar
        </p>

        {error && (
          <div style={{
            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)',
            color: '#fca5a5', borderRadius: '10px', padding: '11px 14px',
            fontSize: '0.82rem', marginBottom: '20px',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={labelStyle}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              required placeholder="seu@email.com" style={inputStyle}
              onFocus={e => e.target.style.borderColor = 'rgba(139,92,246,0.7)'}
              onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
          </div>

          <div>
            <label style={labelStyle}>Senha</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              required placeholder="••••••••" style={inputStyle}
              onFocus={e => e.target.style.borderColor = 'rgba(139,92,246,0.7)'}
              onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer' }}>
              <input type="checkbox" style={{ accentColor: '#7c3aed', width: '14px', height: '14px' }} />
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem' }}>Lembrar de mim</span>
            </label>
            <a href="#" style={{ color: 'rgba(139,92,246,0.6)', fontSize: '0.82rem', textDecoration: 'none' }}>
              Esqueci a senha
            </a>
          </div>

          <button type="submit" disabled={loading} style={{
            padding: '14px', marginTop: '4px',
            background: loading ? 'rgba(109,40,217,0.35)' : '#7c3aed',
            border: 'none', borderRadius: '12px', color: 'white',
            fontWeight: '700', fontSize: '0.92rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s', boxShadow: '0 0 24px rgba(109,40,217,0.35)',
          }}
            onMouseEnter={e => { if (!loading) { e.target.style.background = '#6d28d9'; e.target.style.boxShadow = '0 0 32px rgba(109,40,217,0.55)'; }}}
            onMouseLeave={e => { e.target.style.background = '#7c3aed'; e.target.style.boxShadow = '0 0 24px rgba(109,40,217,0.35)'; }}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.83rem', textAlign: 'center', marginTop: '28px' }}>
          Não tem conta?{' '}
          <Link to="/cadastro" style={{ color: '#a855f7', fontWeight: '600', textDecoration: 'none' }}>
            Criar conta grátis
          </Link>
        </p>
      </div>

      {/* ── DIREITA — VISUAL ── */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg,#0d0020 0%,#1a0040 50%,#0a001a 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }} className="visual-side">

        {/* Glow */}
        <div style={{ position: 'absolute', top: '15%', left: '20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(109,40,217,0.3) 0%,transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '15%', width: '250px', height: '250px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(139,92,246,0.2) 0%,transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none' }} />

        {/* Grid */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(139,92,246,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,0.04) 1px,transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />

        {/* Terminal */}
        <div style={{ position: 'relative', zIndex: 2, width: '380px', maxWidth: '90%' }}>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.6)' }}>

            {/* Barra do terminal */}
            <div style={{ background: 'rgba(139,92,246,0.08)', padding: '11px 16px', display: 'flex', alignItems: 'center', gap: '7px', borderBottom: '1px solid rgba(139,92,246,0.12)' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,95,87,0.6)' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,189,46,0.6)' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(39,201,63,0.6)' }} />
              <span style={{ marginLeft: '8px', color: 'rgba(255,255,255,0.25)', fontSize: '0.73rem' }}>trilha_dev.py</span>
            </div>

            {/* Código */}
            <div style={{ padding: '22px', fontFamily: 'monospace', fontSize: '0.82rem', lineHeight: '1.9' }}>
              <div><span style={{ color: '#a78bfa' }}># Bem-vindo à Trilha Dev</span></div>
              <div style={{ marginTop: '4px' }}>
                <span style={{ color: '#60a5fa' }}>def </span>
                <span style={{ color: '#e2e8f0' }}>aprender_python():</span>
              </div>
              <div>
                <span style={{ color: 'rgba(255,255,255,0.2)' }}>{'    '}</span>
                <span style={{ color: '#e2e8f0' }}>habilidades </span>
                <span style={{ color: '#f472b6' }}>=</span>
                <span style={{ color: '#34d399' }}> []</span>
              </div>
              <div>
                <span style={{ color: 'rgba(255,255,255,0.2)' }}>{'    '}</span>
                <span style={{ color: '#60a5fa' }}>for </span>
                <span style={{ color: '#e2e8f0' }}>dia </span>
                <span style={{ color: '#60a5fa' }}>in </span>
                <span style={{ color: '#34d399' }}>range(365)</span>
                <span style={{ color: '#e2e8f0' }}>:</span>
              </div>
              <div>
                <span style={{ color: 'rgba(255,255,255,0.2)' }}>{'        '}</span>
                <span style={{ color: '#e2e8f0' }}>habilidades.append(</span>
                <span style={{ color: '#34d399' }}>"Python"</span>
                <span style={{ color: '#e2e8f0' }}>)</span>
              </div>
              <div>
                <span style={{ color: 'rgba(255,255,255,0.2)' }}>{'    '}</span>
                <span style={{ color: '#60a5fa' }}>return </span>
                <span style={{ color: '#e2e8f0' }}>habilidades</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
                <span style={{ color: '#4ade80' }}>{'>'}</span>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem' }}>aprender_python()</span>
                <span style={{ display: 'inline-block', width: '8px', height: '15px', background: '#a855f7', animation: 'blink 1s infinite', verticalAlign: 'middle' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        input::placeholder { color: rgba(255,255,255,0.2) !important; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @media (max-width: 768px) {
          .form-side  { flex: 1 !important; padding: 40px 28px !important; }
          .visual-side { display: none !important; }
        }
      `}</style>
    </div>
  );
}
