import { useState } from 'react';

const QUESTION = {
  text: 'Qual palavra-chave é usada para definir uma função em Python?',
  options: ['function', 'def', 'func', 'define'],
  answer: 'def',
  explanation: 'def é a palavra-chave do Python para definir funções. Ex: def minha_funcao():',
};

export default function Quiz({ onCorrect, isDone } = {}) {
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const check = (opt) => {
    if (feedback === 'correct' || isDone) return;
    setSelected(opt);
    const ok = opt === QUESTION.answer;
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) onCorrect?.();
  };

  const glass = (extra = {}) => ({
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '14px',
    ...extra,
  });

  const optionStyle = (opt) => {
    const isSelected = selected === opt;
    const isCorrect = opt === QUESTION.answer;
    let bg = 'rgba(255,255,255,0.08)';
    let border = '1px solid rgba(255,255,255,0.15)';
    let color = 'rgba(255,255,255,0.85)';
    if (isSelected && feedback === 'correct') { bg='rgba(34,197,94,0.2)'; border='1px solid #22c55e'; color='#86efac'; }
    else if (isSelected && feedback === 'wrong') { bg='rgba(239,68,68,0.2)'; border='1px solid #ef4444'; color='#fca5a5'; }
    else if (feedback && isCorrect) { bg='rgba(34,197,94,0.2)'; border='1px solid #22c55e'; color='#86efac'; }
    return {
      width:'100%', padding:'12px 16px', background:bg, border, borderRadius:'50px',
      color, fontWeight:'600', fontSize:'0.9rem', cursor: feedback ? 'default' : 'pointer',
      transition:'all 0.2s', textAlign:'left', fontFamily:'monospace',
    };
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
      <p style={{ color:'white', fontWeight:'600', fontSize:'1rem', lineHeight:1.5, margin:0 }}>
        {QUESTION.text}
      </p>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
        {QUESTION.options.map((opt) => (
          <button key={opt} onClick={() => check(opt)} style={optionStyle(opt)}
            onMouseEnter={e => { if (!feedback && !isDone) e.currentTarget.style.background='rgba(255,255,255,0.15)'; }}
            onMouseLeave={e => { if (!feedback && !isDone) e.currentTarget.style.background='rgba(255,255,255,0.08)'; }}>
            {opt}
          </button>
        ))}
      </div>

      {feedback === 'correct' && (
        <div style={{ ...glass(), padding:'12px 16px', color:'#86efac', fontSize:'0.85rem', fontWeight:'600' }}>
          ✅ Correto! {QUESTION.explanation}
        </div>
      )}
      {feedback === 'wrong' && (
        <div style={{ ...glass(), padding:'12px 16px', color:'#fca5a5', fontSize:'0.85rem' }}>
          ❌ Errado! A resposta correta é <strong style={{color:'#86efac'}}>{QUESTION.answer}</strong>.
        </div>
      )}
      {isDone && !feedback && (
        <div style={{ ...glass(), padding:'12px 16px', color:'#86efac', fontSize:'0.85rem' }}>✅ Já concluído!</div>
      )}
    </div>
  );
}
