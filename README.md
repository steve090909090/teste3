# Trilha Dev

App de aprendizado de programação com exercícios gamificados (Quiz, Organizar
código, Completar código, Digitar código e Encontrar o erro), XP e Nível,
login/cadastro com Firebase Authentication e progresso salvo no Firestore.

## Estrutura

```
trilha-dev-Frontend/
├── Backend/              # API Express + Firebase Admin (Node.js)
│   ├── server.js
│   ├── Key.env           # credenciais do Firebase Admin (NÃO subir pro Git)
│   └── package.json
├── Pages/                # Páginas React
│   ├── Login.jsx
│   ├── Cadastro.jsx
│   ├── TelaInicial.jsx
│   ├── Trilha.jsx
│   └── Components/       # Os 5 tipos de exercício
├── api/                  # Funções que falam com Firebase Auth e o Backend
├── firebaseConfig.js     # Config do Firebase Client (preencher!)
└── package.json
```

## 1. Configurar o Firebase

Você precisa de duas coisas diferentes do Firebase Console:

1. **Web App config** (pública) → Configurações do projeto > Geral > "Seus
   apps" > Web. Cole os valores em `firebaseConfig.js`.
2. **Authentication** → ative o provedor "Email/senha" em
   Authentication > Sign-in method.
3. **Firestore** → crie um banco de dados em modo nativo (Firestore Database
   > Criar banco de dados), usado para guardar XP/Nível de cada usuário.

⚠️ As credenciais que já estavam em `Backend/Key.env` (Admin SDK) são
diferentes da Web App config e são **secretas** — nunca as exponha no
frontend nem no Git. Se esse arquivo já foi compartilhado publicamente em
algum momento, gire a chave no Firebase Console antes de usar em produção.

## 2. Rodar o Backend

```bash
cd Backend
npm install
node server.js
```

Servidor sobe em `http://localhost:5000`.

## 3. Rodar o Frontend

Em outro terminal, na raiz de `trilha-dev-Frontend`:

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173` (porta padrão do Vite).

Se o backend rodar em outro endereço, copie `.env.example` para `.env` e
ajuste `VITE_API_URL`.

## Fluxo do app

1. `/cadastro` ou `/login` — criar conta / entrar (Firebase Auth).
2. `/` — Tela inicial, mostra XP/Nível reais (vindos do backend) e tem o
   botão "Continuar aprendendo".
3. `/trilha` — os 5 exercícios em sequência; cada acerto soma 100 XP de
   verdade (salvo no Firestore).
