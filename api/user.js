// api/user.js
//
// Conecta o frontend com as rotas /api/user/:uid do backend (Express +
// Firestore), para que XP e Nível sejam dados reais e persistidos — antes
// eram apenas valores simulados (setXP(500), setLevel(2)) direto no
// componente da Tela inicial.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function getUserProgress(uid) {
  const res = await fetch(`${API_URL}/api/user/${uid}`);
  if (!res.ok) {
    throw new Error('Erro ao buscar progresso do usuário.');
  }
  return res.json();
}

export async function addXP(uid, amount) {
  const res = await fetch(`${API_URL}/api/user/${uid}/xp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount }),
  });
  if (!res.ok) {
    throw new Error('Erro ao atualizar XP do usuário.');
  }
  return res.json();
}
