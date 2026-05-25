import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PecasPage from './pages/PecasPage';
import MovimentacoesPage from './pages/MovimentacoesPage';
import ConsertosPage from './pages/ConsertosPage';
import RelatoriosPage from './pages/RelatoriosPage';
import Layout from './components/Layout';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './routes/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<PrivateRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/pecas" element={<PecasPage />} />
            <Route path="/movimentacoes" element={<MovimentacoesPage />} />
            <Route path="/consertos" element={<ConsertosPage />} />
            <Route path="/relatorios" element={<RelatoriosPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
