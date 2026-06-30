import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addXP } from '../api/user';

const STAGES = [
  {
    id: 1, title: 'Inspecionar o sistema',
    story: 'O painel mostra que o sistema usa uma variável para controlar as portas. Você precisa identificar o tipo dela.',
    code: ['status_porta = "travada"', 'print(type(status_porta))'],
    question: 'Qual será a saída do print()?',
    options: ["<class 'str'>", "<class 'int'>", "<class 'bool'>", "string"],
    answer: "<class 'str'>",
    explanation: "type() retorna o tipo da variável. \"travada\" é uma string, portanto a saída é <class 'str'>.",
  },
  {
    id: 2, title: 'Alterar o status', type: 'complete',
    story: 'Agora crie uma função que altere o status de "travada" para "aberta".',
    codeBefore: 'def desbloquear_porta(status):\n    return status.replace("travada", ',
    codeAfter: ')',
    answer: '"aberta"',
    hint: 'Use uma string com o novo status entre aspas',
    explanation: 'O método .replace() substitui um texto por outro dentro da string.',
  },
  {
    id: 3, title: 'Liberar os passageiros', type: 'type',
    story: 'Existem 3 portas no ônibus. Use um loop para abrir todas elas.',
    target: 'for porta in portas:\n    porta["status"] = "aberta"',
    hint: 'Use for porta in portas: e dentro do loop atualize porta["status"]',
    explanation: 'O loop for percorre cada porta da lista e altera seu status para "aberta".',
  },
];

const BG = {
  background: 'linear-gradient(135deg,#0d0020 0%,#1a0040 50%,#0a001a 100%)',
};

export default function ExercicioPage({ user }) {
  const navigate = useNavigate();
  const [stage, setStage]             = useState(0);
  const [answer, setAnswer]           = useState('');
  const [selected, setSelected]       = useState(null);
  const [feedback, setFeedback]       = useState(null);
  const [doorOpen, setDoorOpen]       = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [finished, setFinished]       = useState(false);

  const current = STAGES[stage];
  const isLast  = stage === STAGES.length - 1;

  const handleCheck = () => {
    const userAnswer = (current.type === 'complete' || current.type === 'type') ? answer.trim() : selected;
    const correct    = userAnswer === current.answer || userAnswer === current.target?.trim();
    if (correct) {
      setFeedback('correct'); setDoorOpen(true);
      setCelebrating(true); setTimeout(() => setCelebrating(false), 2000);
    } else {
      setFeedback('wrong');
    }
  };

  const handleNext = async () => {
    if (isLast) {
      try { await addXP(user.uid, 100); } catch (e) { console.error(e); }
      setFinished(true);
    } else {
      setStage(s => s + 1); setAnswer(''); setSelected(null); setFeedback(null); setDoorOpen(false);
    }
  };

  if (finished) return (
    <div style={{ ...BG, minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Inter','Segoe UI',system-ui,sans-serif", position:'relative', overflow:'hidden' }}>
      <div style={{ position:'fixed', top:'10%', left:'15%', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle,rgba(109,40,217,0.2) 0%,transparent 70%)', filter:'blur(60px)', pointerEvents:'none' }} />
      <div style={{ position:'fixed', bottom:'10%', right:'10%', width:'350px', height:'350px', borderRadius:'50%', background:'radial-gradient(circle,rgba(139,92,246,0.15) 0%,transparent 70%)', filter:'blur(60px)', pointerEvents:'none' }} />
      <div style={{ position:'fixed', inset:0, backgroundImage:'linear-gradient(rgba(139,92,246,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,0.03) 1px,transparent 1px)', backgroundSize:'40px 40px', pointerEvents:'none' }} />
      <div style={{ textAlign:'center', maxWidth:'400px', padding:'40px 24px', position:'relative', zIndex:10 }}>
        <div style={{ fontSize:'5rem', marginBottom:'16px' }}>🚌✅</div>
        <h1 style={{ color:'white', fontSize:'2rem', fontWeight:'800', margin:'0 0 12px' }}>Portas abertas!</h1>
        <p style={{ color:'rgba(255,255,255,0.4)', lineHeight:1.7, marginBottom:'32px' }}>
          Os passageiros foram libertados! Você usou Python para resolver uma situação real. +100 XP adicionados!
        </p>
        <button onClick={() => navigate('/trilha')} style={{ padding:'14px 32px', background:'#7c3aed', border:'none', borderRadius:'12px', color:'white', fontWeight:'700', fontSize:'0.92rem', cursor:'pointer', boxShadow:'0 0 30px rgba(109,40,217,0.5)' }}>
          Voltar à trilha
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ ...BG, minHeight:'100vh', fontFamily:"'Inter','Segoe UI',system-ui,sans-serif", display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
      {/* Glow */}
      <div style={{ position:'fixed', top:'10%', left:'15%', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle,rgba(109,40,217,0.2) 0%,transparent 70%)', filter:'blur(60px)', pointerEvents:'none', zIndex:0 }} />
      <div style={{ position:'fixed', bottom:'10%', right:'10%', width:'350px', height:'350px', borderRadius:'50%', background:'radial-gradient(circle,rgba(139,92,246,0.15) 0%,transparent 70%)', filter:'blur(60px)', pointerEvents:'none', zIndex:0 }} />
      {/* Grid */}
      <div style={{ position:'fixed', inset:0, backgroundImage:'linear-gradient(rgba(139,92,246,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,0.03) 1px,transparent 1px)', backgroundSize:'40px 40px', pointerEvents:'none', zIndex:0 }} />

      {/* Navbar */}
      <nav style={{ borderBottom:'1px solid rgba(255,255,255,0.06)', padding:'0 32px', height:'60px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'relative', zIndex:10, flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
          <button onClick={() => navigate('/trilha')}
            style={{ background:'none', border:'none', color:'rgba(255,255,255,0.4)', cursor:'pointer', fontSize:'1.1rem', transition:'color 0.2s' }}
            onMouseEnter={e => e.target.style.color='#a855f7'}
            onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.4)'}>←</button>
          <span style={{ color:'rgba(255,255,255,0.4)', fontSize:'0.85rem' }}>Nível 1 — Ônibus em Pane</span>
        </div>
        <div style={{ display:'flex', gap:'6px' }}>
          {STAGES.map((_,i) => (
            <div key={i} style={{ width:'24px', height:'6px', borderRadius:'99px', background: i < stage ? '#7c3aed' : i===stage ? '#a855f7' : 'rgba(255,255,255,0.08)', transition:'all 0.3s' }} />
          ))}
        </div>
      </nav>

      {/* Conteúdo */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', maxWidth:'680px', width:'100%', margin:'0 auto', padding:'32px 24px', boxSizing:'border-box', position:'relative', zIndex:10 }}>

        {/* Narrativa */}
        <div style={{ background:'rgba(109,40,217,0.06)', border:'1px solid rgba(139,92,246,0.2)', borderRadius:'16px', padding:'20px 24px', marginBottom:'20px' }}>
          <div style={{ display:'flex', gap:'14px', alignItems:'flex-start' }}>
            <div style={{ fontSize:'2.2rem', flexShrink:0, filter: doorOpen ? 'drop-shadow(0 0 12px #22c55e)' : 'none', transition:'filter 0.5s' }}>🚌</div>
            <div>
              <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.72rem', textTransform:'uppercase', letterSpacing:'0.8px', margin:'0 0 6px', fontWeight:'600' }}>
                Passo {stage + 1} de {STAGES.length} — {current.title}
              </p>
              <p style={{ color:'rgba(255,255,255,0.75)', fontSize:'0.9rem', lineHeight:1.7, margin:0 }}>
                {current.story}
              </p>
            </div>
          </div>
          <div style={{ marginTop:'14px', display:'flex', alignItems:'center', gap:'8px' }}>
            <div style={{ width:'9px', height:'9px', borderRadius:'50%', background: doorOpen ? '#22c55e' : '#ef4444', boxShadow: doorOpen ? '0 0 8px #22c55e' : '0 0 8px #ef4444', transition:'all 0.5s' }} />
            <span style={{ color: doorOpen ? '#86efac' : '#fca5a5', fontSize:'0.78rem', fontWeight:'600', transition:'color 0.5s' }}>
              Porta: {doorOpen ? 'ABERTA ✓' : 'TRAVADA'}
            </span>
          </div>
        </div>

        {/* Exercício */}
        <div style={{ background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'16px', padding:'22px', marginBottom:'14px' }}>

          {/* Quiz */}
          {!current.type && (
            <>
              <div style={{ background:'rgba(0,0,0,0.5)', border:'1px solid rgba(139,92,246,0.12)', borderRadius:'12px', padding:'14px 18px', fontFamily:'monospace', fontSize:'0.84rem', color:'#e2e8f0', lineHeight:1.8, marginBottom:'18px' }}>
                {current.code.map((line, i) => (
                  <div key={i}>
                    <span style={{ color:'rgba(255,255,255,0.18)', marginRight:'14px', fontSize:'0.7rem' }}>{i+1}</span>
                    <span style={{ color: line.startsWith('print') ? '#60a5fa' : '#e2e8f0' }}>{line}</span>
                  </div>
                ))}
              </div>
              <p style={{ color:'white', fontWeight:'600', fontSize:'0.92rem', marginBottom:'12px' }}>{current.question}</p>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px' }}>
                {current.options.map(opt => {
                  let bg='rgba(255,255,255,0.03)', border='rgba(255,255,255,0.07)', color='rgba(255,255,255,0.65)';
                  if (selected===opt) { if(feedback==='correct'){bg='rgba(34,197,94,0.12)';border='#22c55e';color='#86efac';} else if(feedback==='wrong'){bg='rgba(239,68,68,0.12)';border='#ef4444';color='#fca5a5';} else{bg='rgba(109,40,217,0.2)';border='rgba(139,92,246,0.6)';color='white';} }
                  else if(feedback==='correct'&&opt===current.answer){bg='rgba(34,197,94,0.12)';border='#22c55e';color='#86efac';}
                  return (
                    <button key={opt} onClick={() => { if (!feedback) setSelected(opt); }}
                      style={{ padding:'11px 14px', background:bg, border:`1px solid ${border}`, borderRadius:'10px', color, fontFamily:'monospace', fontSize:'0.82rem', cursor: feedback?'default':'pointer', textAlign:'left', transition:'all 0.2s' }}
                      onMouseEnter={e => { if(!feedback&&selected!==opt) e.currentTarget.style.background='rgba(255,255,255,0.06)'; }}
                      onMouseLeave={e => { if(!feedback&&selected!==opt) e.currentTarget.style.background='rgba(255,255,255,0.03)'; }}>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Complete */}
          {current.type==='complete' && (
            <>
              <div style={{ background:'rgba(0,0,0,0.5)', border:'1px solid rgba(139,92,246,0.12)', borderRadius:'12px', padding:'14px 18px', fontFamily:'monospace', fontSize:'0.84rem', color:'#e2e8f0', lineHeight:1.9, marginBottom:'12px' }}>
                <span style={{ color:'rgba(255,255,255,0.18)', marginRight:'14px', fontSize:'0.7rem' }}>1</span>
                <span style={{ color:'#60a5fa' }}>def </span><span>desbloquear_porta(status):</span><br/>
                <span style={{ color:'rgba(255,255,255,0.18)', marginRight:'14px', fontSize:'0.7rem' }}>2</span>
                <span style={{ marginLeft:'16px' }}>    return status.replace("travada", </span>
                <input value={answer} onChange={e => { setAnswer(e.target.value); setFeedback(null); }} disabled={feedback==='correct'} placeholder='???'
                  style={{ display:'inline-block', width:'90px', padding:'2px 8px', background: feedback==='correct'?'rgba(34,197,94,0.18)':feedback==='wrong'?'rgba(239,68,68,0.18)':'rgba(139,92,246,0.15)', border: feedback==='correct'?'1px solid #22c55e':feedback==='wrong'?'1px solid #ef4444':'1px solid rgba(139,92,246,0.4)', borderRadius:'6px', color:'white', fontFamily:'monospace', fontSize:'0.84rem', outline:'none' }} />
                <span>)</span>
              </div>
              <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.78rem', margin:0 }}>💡 {current.hint}</p>
            </>
          )}

          {/* Type */}
          {current.type==='type' && (
            <>
              <p style={{ color:'white', fontWeight:'600', fontSize:'0.92rem', margin:'0 0 12px' }}>
                Dado <code style={{ background:'rgba(139,92,246,0.15)', padding:'2px 6px', borderRadius:'5px', fontSize:'0.82rem' }}>portas = [...]</code>, complete o loop:
              </p>
              <textarea value={answer} onChange={e => { setAnswer(e.target.value); setFeedback(null); }} disabled={feedback==='correct'} rows={3}
                placeholder={'for porta in portas:\n    porta["status"] = "aberta"'}
                style={{ width:'100%', padding:'13px 16px', background:'rgba(0,0,0,0.4)', border: feedback==='correct'?'1px solid #22c55e':feedback==='wrong'?'1px solid #ef4444':'1px solid rgba(255,255,255,0.08)', borderRadius:'10px', color:'white', fontFamily:'monospace', fontSize:'0.83rem', outline:'none', resize:'none', lineHeight:1.8, boxSizing:'border-box' }}
                onFocus={e => { if(!feedback) e.target.style.borderColor='rgba(139,92,246,0.5)'; }}
                onBlur={e  => { if(!feedback) e.target.style.borderColor='rgba(255,255,255,0.08)'; }} />
              <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.78rem', margin:'8px 0 0' }}>💡 {current.hint}</p>
            </>
          )}
        </div>

        {/* Feedback */}
        {feedback==='correct' && (
          <div style={{ background:'rgba(34,197,94,0.07)', border:'1px solid rgba(34,197,94,0.25)', borderRadius:'12px', padding:'13px 18px', marginBottom:'14px', display:'flex', gap:'10px', alignItems:'flex-start' }}>
            <span>✅</span>
            <div>
              <p style={{ color:'#86efac', fontWeight:'700', fontSize:'0.88rem', margin:'0 0 3px' }}>Correto!</p>
              <p style={{ color:'rgba(134,239,172,0.65)', fontSize:'0.82rem', margin:0 }}>{current.explanation}</p>
            </div>
          </div>
        )}
        {feedback==='wrong' && (
          <div style={{ background:'rgba(239,68,68,0.07)', border:'1px solid rgba(239,68,68,0.25)', borderRadius:'12px', padding:'13px 18px', marginBottom:'14px', display:'flex', gap:'10px' }}>
            <span>❌</span>
            <p style={{ color:'#fca5a5', fontSize:'0.85rem', margin:0 }}>Não está correto. Revise e tente novamente.</p>
          </div>
        )}

        {/* Botões */}
        {feedback !== 'correct' ? (
          <button onClick={handleCheck}
            disabled={(!current.type && !selected) || (current.type && !answer.trim())}
            style={{ width:'100%', padding:'14px', background:'#7c3aed', border:'none', borderRadius:'12px', color:'white', fontWeight:'700', fontSize:'0.92rem', cursor:'pointer', transition:'all 0.2s', boxShadow:'0 0 24px rgba(109,40,217,0.4)', opacity:(!current.type&&!selected)||(current.type&&!answer.trim())?0.4:1 }}>
            Verificar
          </button>
        ) : (
          <button onClick={handleNext}
            style={{ width:'100%', padding:'14px', background:'#7c3aed', border:'none', borderRadius:'12px', color:'white', fontWeight:'700', fontSize:'0.92rem', cursor:'pointer', transition:'all 0.2s', boxShadow:'0 0 24px rgba(109,40,217,0.4)' }}>
            {isLast ? '🏆 Finalizar Nível' : 'Próximo →'}
          </button>
        )}
      </div>

      {/* Celebração */}
      {celebrating && (
        <div style={{ position:'fixed', inset:0, pointerEvents:'none', display:'flex', alignItems:'center', justifyContent:'center', zIndex:50 }}>
          <div style={{ textAlign:'center', animation:'popIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards' }}>
            <div style={{ fontSize:'3.5rem', marginBottom:'8px' }}>🎉</div>
            <div style={{ background:'#7c3aed', color:'white', fontWeight:'800', padding:'10px 24px', borderRadius:'50px', fontSize:'1.1rem', boxShadow:'0 8px 30px rgba(109,40,217,0.6)' }}>
              Porta aberta! ✓
            </div>
          </div>
          {[...Array(10)].map((_,i)=>(
            <div key={i} style={{ position:'absolute', width:'10px', height:'10px', borderRadius:'50%', background:['#a855f7','#7c3aed','#22c55e','#f59e0b','#60a5fa'][i%5], left:`${15+i*7}%`, top:`${25+Math.sin(i)*25}%`, animation:`fall 1.2s ease-in ${i*0.07}s forwards` }} />
          ))}
        </div>
      )}

      <style>{`
        input::placeholder,textarea::placeholder{color:rgba(255,255,255,0.2)!important;}
        @keyframes popIn{0%{transform:scale(0.4);opacity:0}60%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
        @keyframes fall{0%{transform:translateY(-10px) rotate(0);opacity:1}100%{transform:translateY(90vh) rotate(540deg);opacity:0}}
      `}</style>
    </div>
  );
}
