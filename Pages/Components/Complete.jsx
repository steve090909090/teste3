import { useState } from 'react';

const CODE_BEFORE = 'def dobro(n):\n    return n ';
const CORRECT = '* 2';

export default function CompleteCode({ onCorrect, isDone } = {}) {
  const [value, setValue] = useState('');
  const [feedback, setFeedback] = useState(null);

  const check = (e) => {
    e.preventDefault();
    if (isDone || feedback === 'correct') return;
    const ok = value.trim() === CORRECT;
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) onCorrect?.();
  };

  const glass = (extra={}) => ({ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'14px', ...extra });

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
      <p style={{ color:'white', fontWeight:'600', fontSize:'1rem', margin:0 }}>
        Complete o código para retornar o <span style={{ color:'#c084fc' }}>dobro</span> de <code style={{ background:'rgba(255,255,255,0.1)', padding:'1px 6px', borderRadius:'6px', color:'#e9d5ff' }}>n</code>:
      </p>

      {/* Bloco de código */}
      <div style={{ background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'14px', padding:'16px', fontFamily:'monospace', fontSize:'0.9rem', color:'rgba(255,255,255,0.85)' }}>
        <span style={{ whiteSpace:'pre' }}>{CODE_BEFORE}</span>
        <input
          type="text" value={value}
          onChange={e => { setValue(e.target.value); setFeedback(null); }}
          disabled={feedback === 'correct' || isDone}
          placeholder="???"
          style={{
            display:'inline-block', width:'80px', padding:'2px 8px',
            background: feedback==='correct' ? 'rgba(34,197,94,0.2)' : feedback==='wrong' ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.15)',
            border: feedback==='correct' ? '1px solid #22c55e' : feedback==='wrong' ? '1px solid #ef4444' : '1px solid rgba(168,85,247,0.6)',
            borderRadius:'8px', color:'white', fontFamily:'monospace', fontSize:'0.9rem',
            outline:'none', textAlign:'center', transition:'all 0.2s',
          }}
        />
      </div>

      <p style={{ color:'rgba(255,255,255,0.4)', fontSize:'0.75rem', margin:0 }}>
        💡 Dica: use o operador de multiplicação
      </p>

      {feedback === 'correct' && <div style={{ ...glass(), padding:'12px 16px', color:'#86efac', fontSize:'0.85rem', fontWeight:'600' }}>✅ Correto! <code style={{background:'rgba(34,197,94,0.2)',padding:'1px 6px',borderRadius:'6px'}}>return n * 2</code> retorna o dobro de n.</div>}
      {feedback === 'wrong' && <div style={{ ...glass(), padding:'12px 16px', color:'#fca5a5', fontSize:'0.85rem' }}>❌ Não está certo. Tente <code style={{background:'rgba(239,68,68,0.2)',padding:'1px 6px',borderRadius:'6px'}}>* 2</code>.</div>}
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
