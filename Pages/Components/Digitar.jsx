import { useState } from 'react';

const TARGET = 'print("Olá, mundo!")';

export default function TypeCode({ onCorrect, isDone } = {}) {
  const [value, setValue] = useState('');
  const [feedback, setFeedback] = useState(null);

  const correctChars = TARGET.split('').filter((c, i) => c === value[i]).length;
  const pct = value.length > 0 ? Math.round((correctChars / TARGET.length) * 100) : 0;

  const check = (e) => {
    e.preventDefault();
    if (isDone || feedback === 'correct') return;
    const ok = value.trim() === TARGET;
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) onCorrect?.();
  };

  const glass = (extra={}) => ({ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'14px', ...extra });

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
      <p style={{ color:'white', fontWeight:'600', fontSize:'1rem', margin:0 }}>
        Digite exatamente o comando Python abaixo:
      </p>

      {/* Código alvo */}
      <div style={{ background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'14px', padding:'14px 18px', fontFamily:'monospace', fontSize:'1rem', color:'#e9d5ff', userSelect:'none', letterSpacing:'0.5px' }}>
        {TARGET}
      </div>

      <input
        type="text" value={value}
        onChange={e => { setValue(e.target.value); setFeedback(null); }}
        disabled={feedback === 'correct' || isDone}
        placeholder="Digite aqui..."
        style={{
          width:'100%', padding:'12px 16px', boxSizing:'border-box',
          background: feedback==='correct' ? 'rgba(34,197,94,0.15)' : feedback==='wrong' ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.1)',
          border: feedback==='correct' ? '1px solid #22c55e' : feedback==='wrong' ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.2)',
          borderRadius:'50px', color:'white', fontFamily:'monospace', fontSize:'0.9rem',
          outline:'none', transition:'all 0.2s',
        }}
      />

      {/* Barra de precisão */}
      {value.length > 0 && feedback !== 'correct' && (
        <div>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'4px' }}>
            <span style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.73rem' }}>Precisão</span>
            <span style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.73rem' }}>{pct}%</span>
          </div>
          <div style={{ width:'100%', height:'6px', background:'rgba(255,255,255,0.1)', borderRadius:'99px', overflow:'hidden' }}>
            <div style={{
              height:'100%', borderRadius:'99px', transition:'width 0.3s',
              background: pct===100 ? '#22c55e' : pct>60 ? '#f59e0b' : '#ef4444',
              width:`${pct}%`,
            }} />
          </div>
        </div>
      )}

      {feedback === 'correct' && <div style={{ ...glass(), padding:'12px 16px', color:'#86efac', fontSize:'0.85rem', fontWeight:'600' }}>✅ Perfeito! <code style={{background:'rgba(34,197,94,0.2)',padding:'1px 6px',borderRadius:'6px'}}>print()</code> exibe texto no terminal em Python.</div>}
      {feedback === 'wrong' && <div style={{ ...glass(), padding:'12px 16px', color:'#fca5a5', fontSize:'0.85rem' }}>❌ Não está idêntico. Atenção às aspas e maiúsculas.</div>}
      {isDone && !feedback && <div style={{ ...glass(), padding:'12px 16px', color:'#86efac', fontSize:'0.85rem' }}>✅ Já concluído!</div>}

      {feedback !== 'correct' && !isDone && (
        <button onClick={check} style={{
          width:'100%', padding:'13px',
          background:'linear-gradient(90deg,#7c3aed,#a855f7)',
          border:'none', borderRadius:'50px', color:'white',
          fontWeight:'700', fontSize:'0.9rem', letterSpacing:'1px',
          cursor:'pointer', textTransform:'uppercase',
          boxShadow:'0 4px 20px rgba(139,92,246,0.4)', transition:'all 0.2s',
        }}
          onMouseEnter={e=>e.target.style.transform='scale(1.02)'}
          onMouseLeave={e=>e.target.style.transform='scale(1)'}
        >Verificar</button>
      )}
    </div>
  );
}
