import { useState } from 'react';

const LINES = [
  'def calcular(a, b):',
  '    resutado = a + b',
  '    return resutado',
];
const BUGGY_INDEX = 1;
const EXPLANATION = '"resutado" está escrito errado — falta a letra "l". O correto é "resultado".';

export default function FindError({ onCorrect, isDone } = {}) {
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const check = () => {
    if (selected === null) { setFeedback('select'); return; }
    const ok = selected === BUGGY_INDEX;
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) onCorrect?.();
  };

  const glass = (extra={}) => ({ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'14px', ...extra });

  const lineStyle = (i) => {
    const isSel = selected === i;
    const isCorrectLine = i === BUGGY_INDEX;
    let bg = 'rgba(255,255,255,0.07)';
    let border = '1px solid rgba(255,255,255,0.12)';
    let color = 'rgba(255,255,255,0.8)';
    if (isSel && feedback === 'correct') { bg='rgba(34,197,94,0.2)'; border='1px solid #22c55e'; color='#86efac'; }
    else if (isSel && (feedback === 'wrong' || feedback === null)) { bg='rgba(168,85,247,0.2)'; border='1px solid #a855f7'; color='white'; }
    else if (feedback === 'correct' && isCorrectLine) { bg='rgba(34,197,94,0.2)'; border='1px solid #22c55e'; color='#86efac'; }
    return { width:'100%', textAlign:'left', padding:'11px 16px', background:bg, border, borderRadius:'12px', color, fontFamily:'monospace', fontSize:'0.88rem', cursor: feedback==='correct'||isDone ? 'default' : 'pointer', transition:'all 0.2s' };
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
      <p style={{ color:'white', fontWeight:'600', fontSize:'1rem', margin:0 }}>
        Clique na linha que contém o <span style={{ color:'#fca5a5' }}>erro</span>:
      </p>

      <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
        {LINES.map((line, i) => (
          <button key={i} type="button"
            onClick={() => { if (feedback !== 'correct' && !isDone) { setSelected(i); setFeedback(null); } }}
            style={lineStyle(i)}
            onMouseEnter={e => { if (feedback !== 'correct' && !isDone && selected !== i) e.currentTarget.style.background='rgba(255,255,255,0.12)'; }}
            onMouseLeave={e => { if (feedback !== 'correct' && !isDone && selected !== i) e.currentTarget.style.background='rgba(255,255,255,0.07)'; }}
          >
            <span style={{ color:'rgba(255,255,255,0.3)', marginRight:'12px', fontSize:'0.75rem' }}>{i + 1}</span>
            {line}
          </button>
        ))}
      </div>

      {feedback === 'correct' && <div style={{ ...glass(), padding:'12px 16px', color:'#86efac', fontSize:'0.85rem', fontWeight:'600' }}>✅ Isso mesmo! {EXPLANATION}</div>}
      {feedback === 'wrong' && <div style={{ ...glass(), padding:'12px 16px', color:'#fca5a5', fontSize:'0.85rem' }}>❌ Não é essa linha. Procure por erros de digitação.</div>}
      {feedback === 'select' && <div style={{ ...glass(), padding:'12px 16px', color:'#fde68a', fontSize:'0.85rem' }}>⚠️ Selecione uma linha antes de verificar.</div>}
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
