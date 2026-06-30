import { useState } from 'react';

const CORRECT_ORDER = [
  'def somar(a, b):',
  '    resultado = a + b',
  '    return resultado',
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (a.every((v, i) => v === CORRECT_ORDER[i])) return shuffle(arr);
  return a;
}

export default function ArrangeCode({ onCorrect, isDone } = {}) {
  const [lines, setLines] = useState(() => shuffle(CORRECT_ORDER));
  const [feedback, setFeedback] = useState(null);

  const moveLine = (index, dir) => {
    if (feedback === 'correct' || isDone) return;
    const t = index + dir;
    if (t < 0 || t >= lines.length) return;
    const n = [...lines];
    [n[index], n[t]] = [n[t], n[index]];
    setLines(n);
    setFeedback(null);
  };

  const check = () => {
    const ok = lines.every((l, i) => l === CORRECT_ORDER[i]);
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) onCorrect?.();
  };

  const glass = (extra={}) => ({
    background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'14px', ...extra,
  });

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
      <p style={{ color:'white', fontWeight:'600', fontSize:'1rem', margin:0 }}>
        Coloque as linhas na ordem certa para montar a função Python:
      </p>

      <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
        {lines.map((line, i) => (
          <div key={line} style={{ display:'flex', alignItems:'center', gap:'8px' }}>
            <pre style={{
              flex:1, padding:'10px 16px', margin:0,
              background: feedback==='correct' ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.08)',
              border: feedback==='correct' ? '1px solid #22c55e' : '1px solid rgba(255,255,255,0.15)',
              borderRadius:'12px', color: feedback==='correct' ? '#86efac' : 'rgba(255,255,255,0.9)',
              fontFamily:'monospace', fontSize:'0.88rem', transition:'all 0.3s',
            }}>{line}</pre>
            <div style={{ display:'flex', flexDirection:'column', gap:'4px' }}>
              {[[-1,'↑'],[1,'↓']].map(([dir, arrow]) => (
                <button key={dir} onClick={() => moveLine(i, dir)}
                  disabled={(dir===-1 && i===0)||(dir===1 && i===lines.length-1)||feedback==='correct'||isDone}
                  style={{
                    width:'30px', height:'26px', borderRadius:'8px',
                    background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)',
                    color:'white', cursor:'pointer', fontSize:'0.8rem', transition:'all 0.2s',
                    opacity: ((dir===-1&&i===0)||(dir===1&&i===lines.length-1)||feedback==='correct'||isDone) ? 0.2 : 1,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(139,92,246,0.5)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.1)'; }}
                >{arrow}</button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {feedback === 'correct' && <div style={{ ...glass(), padding:'12px 16px', color:'#86efac', fontSize:'0.85rem', fontWeight:'600' }}>✅ Perfeito! As linhas estão na ordem certa.</div>}
      {feedback === 'wrong' && <div style={{ ...glass(), padding:'12px 16px', color:'#fca5a5', fontSize:'0.85rem' }}>❌ Ainda não está certo. Tente reordenar novamente.</div>}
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
