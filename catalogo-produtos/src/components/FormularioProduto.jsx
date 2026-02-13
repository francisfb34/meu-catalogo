import React, { useState } from 'react';

function FormularioProduto({ onAdicionarProduto }) {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validação dos campos obrigatórios
    if (!nome.trim() || !preco || !descricao.trim()) {
      alert('Por favor, preencha todos os campos obrigatórios!');
      return;
    }

    const novoProduto = {
      id: Date.now(),
      nome: nome.trim(),
      preco: parseFloat(preco),
      descricao: descricao.trim(),
      imagem: imagem.trim()
    };

    onAdicionarProduto(novoProduto);

    // Limpar o formulário
    setNome('');
    setPreco('');
    setDescricao('');
    setImagem('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
      <h2 className="text-3xl font-bold text-purple-600 mb-6">Adicionar Novo Produto</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="nome" className="block mb-2 text-gray-700 font-semibold">
            Nome do Produto *
          </label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Notebook Dell Inspiron"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
            required
          />
        </div>

        <div>
          <label htmlFor="preco" className="block mb-2 text-gray-700 font-semibold">
            Preço (R$) *
          </label>
          <input
            type="number"
            id="preco"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            placeholder="Ex: 2999.99"
            step="0.01"
            min="0"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
            required
          />
        </div>

        <div>
          <label htmlFor="descricao" className="block mb-2 text-gray-700 font-semibold">
            Descrição *
          </label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva as características do produto..."
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors min-h-32 resize-y"
            required
          />
        </div>

        <div>
          <label htmlFor="imagem" className="block mb-2 text-gray-700 font-semibold">
            URL da Imagem (opcional)
          </label>
          <input
            type="url"
            id="imagem"
            value={imagem}
            onChange={(e) => setImagem(e.target.value)}
            placeholder="https://exemplo.com/imagem.jpg"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 px-8 rounded-lg hover:from-purple-700 hover:to-indigo-700 transform hover:-translate-y-1 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Adicionar Produto
        </button>
      </form>
    </div>
  );
}

export default FormularioProduto;
