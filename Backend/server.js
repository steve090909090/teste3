const path = require('path');
const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');

// ⚠️ CORREÇÃO: dotenv só lê ".env" por padrão. Como o arquivo se chama
// "Key.env", o caminho precisa ser informado explicitamente, senão
// nenhuma das variáveis abaixo seria carregada.
require('dotenv').config({ path: path.join(__dirname, 'Key.env') });

const app = express();
app.use(cors());
app.use(express.json());

// ✅ CONFIGURAÇÃO DO FIREBASE
// ⚠️ CORREÇÃO: "applicationDefault()" ignora as variáveis do Key.env e só
// funciona se existir a variável de ambiente GOOGLE_APPLICATION_CREDENTIALS
// apontando para um arquivo de credenciais, ou se o app estiver rodando
// dentro do Google Cloud. Como temos as credenciais em Key.env, o correto
// é usar "admin.credential.cert(...)" com elas.
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      // As quebras de linha da private key chegam como "\n" (texto) no .env,
      // por isso precisam ser convertidas de volta para quebras de linha reais.
      privateKey: process.env.FIREBASE_PRIVATE_KEY
        ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
        : undefined,
    }),
  });
}
const db = admin.firestore();

// ✅ ROTA DE TESTE (PARA VERIFICAR SE ESTÁ FUNCIONANDO)
app.get('/', (req, res) => {
  res.send('🚀 Trilha Dev Backend está rodando! Acesse http://localhost:5000/api/test');
});

// ✅ ROTA DE EXEMPLO PARA TESTE
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend conectado com sucesso!', timestamp: new Date() });
});

// ✅ PROGRESSO DO USUÁRIO (XP e Nível) — antes isso era simulado no frontend.
// Agora fica salvo de fato no Firestore, na coleção "users".
app.get('/api/user/:uid', async (req, res) => {
  try {
    const { uid } = req.params;
    const ref = db.collection('users').doc(uid);
    const doc = await ref.get();
    if (!doc.exists) {
      const initial = { xp: 0, level: 1 };
      await ref.set(initial);
      return res.json(initial);
    }
    res.json(doc.data());
  } catch (err) {
    console.error('❌ Erro ao buscar progresso do usuário:', err);
    res.status(500).json({ error: 'Erro ao buscar progresso do usuário.' });
  }
});

// ✅ Soma XP ao usuário e recalcula o nível (cada 500 XP = 1 nível).
app.post('/api/user/:uid/xp', async (req, res) => {
  try {
    const { uid } = req.params;
    const { amount } = req.body;
    if (typeof amount !== 'number' || Number.isNaN(amount)) {
      return res.status(400).json({ error: '"amount" deve ser um número.' });
    }

    const ref = db.collection('users').doc(uid);
    const doc = await ref.get();
    const current = doc.exists ? doc.data() : { xp: 0, level: 1 };

    const newXP = (current.xp || 0) + amount;
    const newLevel = Math.floor(newXP / 500) + 1;
    const updated = { xp: newXP, level: newLevel };

    await ref.set(updated, { merge: true });
    res.json(updated);
  } catch (err) {
    console.error('❌ Erro ao atualizar XP:', err);
    res.status(500).json({ error: 'Erro ao atualizar XP.' });
  }
});

// 🔥 LINHA CRÍTICA: ESTA É QUE FAZ O SERVIDOR FICAR ATIVO
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`====================================`);
  console.log(`🚀 Servidor do Trilha Dev iniciado!`);
  console.log(`📡 Acesse: http://localhost:${PORT}`);
  console.log(`🧪 Teste: http://localhost:${PORT}/api/test`);
  console.log(`====================================`);
});

// ✅ TRATAMENTO DE ERROS (EVITA FECHAMENTO SILENCIOSO)
// ⚠️ CORREÇÃO: havia um erro de digitação ("FEECHAMENTO" -> "FECHAMENTO").
process.on('unhandledRejection', (err) => {
  console.error('❌ Erro não tratado:', err);
  process.exit(1);
});
