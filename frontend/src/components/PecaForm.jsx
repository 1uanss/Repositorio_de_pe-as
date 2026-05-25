import React, { useState, useEffect } from 'react';

export default function PecaForm({ onSubmit, initialData = {}, fornecedores = [], onClose }) {
  const [form, setForm] = useState({
    nome: '',
    codigo: '',
    categoria: '',
    marca: '',
    quantidade: 0,
    valor_unitario: '',
    quantidade_minima: 0,
    fornecedor_id: ''
  });

  useEffect(() => {
    if (initialData) setForm({ ...form, ...initialData });
    // eslint-disable-next-line
  }, [initialData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="nome" value={form.nome} onChange={handleChange} required placeholder="Nome" className="p-2 rounded bg-gray-700 w-full" />
        <input name="codigo" value={form.codigo} onChange={handleChange} required placeholder="Código" className="p-2 rounded bg-gray-700 w-full" />
        <input name="categoria" value={form.categoria} onChange={handleChange} placeholder="Categoria" className="p-2 rounded bg-gray-700 w-full" />
        <input name="marca" value={form.marca} onChange={handleChange} placeholder="Marca" className="p-2 rounded bg-gray-700 w-full" />
        <input name="quantidade" type="number" value={form.quantidade} onChange={handleChange} required placeholder="Quantidade" className="p-2 rounded bg-gray-700 w-full" />
        <input name="valor_unitario" type="number" step="0.01" value={form.valor_unitario} onChange={handleChange} placeholder="Valor Unitário" className="p-2 rounded bg-gray-700 w-full" />
        <input name="quantidade_minima" type="number" value={form.quantidade_minima} onChange={handleChange} placeholder="Qtd. Mínima" className="p-2 rounded bg-gray-700 w-full" />
        <select name="fornecedor_id" value={form.fornecedor_id} onChange={handleChange} className="p-2 rounded bg-gray-700 w-full">
          <option value="">Fornecedor</option>
          {fornecedores.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
        </select>
      </div>
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500">Cancelar</button>
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-bold">Salvar</button>
      </div>
    </form>
  );
}
