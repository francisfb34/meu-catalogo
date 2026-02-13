import React from 'react';

function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
      <div className="w-full h-64 bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-6xl">
        {imagem ? (
          <img src={imagem} alt={nome} className="w-full h-full object-cover" />
        ) : (
          <span>📦</span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">{nome}</h3>
        <p className="text-3xl font-bold text-purple-600 mb-4">
          {new Intl.NumberFormat('pt-BR', { 
            style: 'currency', 
            currency: 'BRL' 
          }).format(preco)}
        </p>
        <p className="text-gray-600 leading-relaxed">{descricao}</p>
      </div>
    </div>
  );
}

export default ProdutoCard;
