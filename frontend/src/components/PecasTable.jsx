import React from 'react';

export default function PecasTable({ pecas, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-gray-800 rounded shadow">
        <thead>
          <tr className="bg-gray-700">
            <th className="p-2">Nome</th>
            <th className="p-2">Código</th>
            <th className="p-2">Categoria</th>
            <th className="p-2">Marca</th>
            <th className="p-2">Qtd.</th>
            <th className="p-2">Valor Unitário</th>
            <th className="p-2">Qtd. Mínima</th>
            <th className="p-2">Fornecedor</th>
            <th className="p-2">Ações</th>
          </tr>
        </thead>
        <tbody>
          {pecas.map(peca => (
            <tr key={peca.id} className="border-b border-gray-700 hover:bg-gray-700 transition">
              <td className="p-2">{peca.nome}</td>
              <td className="p-2">{peca.codigo}</td>
              <td className="p-2">{peca.categoria}</td>
              <td className="p-2">{peca.marca}</td>
              <td className="p-2">{peca.quantidade}</td>
              <td className="p-2">R$ {Number(peca.valor_unitario).toFixed(2)}</td>
              <td className="p-2">{peca.quantidade_minima}</td>
              <td className="p-2">{peca.fornecedor_nome || '-'}</td>
              <td className="p-2 flex gap-2">
                <button onClick={() => onEdit(peca)} className="px-2 py-1 bg-yellow-500 hover:bg-yellow-600 rounded text-xs">Editar</button>
                <button onClick={() => onDelete(peca)} className="px-2 py-1 bg-red-600 hover:bg-red-700 rounded text-xs text-white">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
