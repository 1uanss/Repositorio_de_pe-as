import React from 'react';

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      {/* Cards, gráficos e últimas movimentações serão implementados aqui */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded shadow flex flex-col items-center animate-fade-in">
          <span className="text-gray-400">Total de Peças</span>
          <span className="text-3xl font-bold">0</span>
        </div>
        <div className="bg-gray-800 p-6 rounded shadow flex flex-col items-center animate-fade-in">
          <span className="text-gray-400">Total em Estoque</span>
          <span className="text-3xl font-bold">0</span>
        </div>
        <div className="bg-gray-800 p-6 rounded shadow flex flex-col items-center animate-fade-in">
          <span className="text-gray-400">Estoque Baixo</span>
          <span className="text-3xl font-bold">0</span>
        </div>
        <div className="bg-gray-800 p-6 rounded shadow flex flex-col items-center animate-fade-in">
          <span className="text-gray-400">Últimas Movimentações</span>
          <span className="text-3xl font-bold">0</span>
        </div>
      </div>
      {/* Gráfico de entradas e saídas mensais */}
      <div className="bg-gray-800 p-6 rounded shadow mb-8 animate-fade-in">
        <h2 className="text-lg font-semibold mb-4">Entradas x Saídas (Mensal)</h2>
        {/* Chart.js será implementado aqui */}
        <div className="h-64 flex items-center justify-center text-gray-500">[Gráfico]</div>
      </div>
    </div>
  );
}
