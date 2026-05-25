import React from 'react';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6">
      <div className="font-semibold text-lg">Painel Administrativo</div>
      <div className="flex items-center gap-4">
        <span className="text-gray-300">{user?.nome}</span>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded transition"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
