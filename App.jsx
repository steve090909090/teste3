import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthChange } from './api/auth';
import LoginPage     from './Pages/Login';
import RegisterPage  from './Pages/Cadastro';
import HomePage      from './Pages/TelaInicial';
import TrilhaPage    from './Pages/Trilha';
import ExercicioPage from './Pages/Exercicio';

function PrivateRoute({ user, children }) {
  if (user === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-purple-400">
        Carregando...
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsubscribe = onAuthChange(setUser);
    return unsubscribe;
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/cadastro" element={<RegisterPage />} />
        <Route path="/" element={
          <PrivateRoute user={user}>
            <HomePage user={user} />
          </PrivateRoute>
        } />
        <Route path="/trilha" element={
          <PrivateRoute user={user}>
            <TrilhaPage user={user} />
          </PrivateRoute>
        } />
        <Route path="/exercicio" element={
          <PrivateRoute user={user}>
            <ExercicioPage user={user} />
          </PrivateRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}