// api/auth.js
//
// ⚠️ CORREÇÃO: este arquivo não existia no projeto, mas era importado em
// "Pages/Cadastro.jsx" (`import { signUp } from '../api/auth'`), o que
// quebraria a build com um erro de "module not found".
//
// Além disso, "Pages/Login.jsx" e "Pages/Tela inicial.jsx" usavam
// "next-auth/react", uma biblioteca exclusiva do framework Next.js que não
// tem nenhuma configuração de servidor (rota /api/auth/[...nextauth]) neste
// projeto — ou seja, também nunca funcionaria. Como o backend já usa
// Firebase Admin, o mais consistente é o frontend usar o Firebase Client
// SDK para autenticação, então este módulo centraliza isso.
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from '../firebaseConfig';

export async function signUp(name, email, password) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  if (name) {
    await updateProfile(user, { displayName: name });
  }
  return user;
}

export async function signIn(email, password) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

export function signOut() {
  return firebaseSignOut(auth);
}

// Permite que qualquer componente saiba quando o usuário loga/desloga,
// sem depender do "useSession" do next-auth.
export function onAuthChange(callback) {
  return onAuthStateChanged(auth, callback);
}
