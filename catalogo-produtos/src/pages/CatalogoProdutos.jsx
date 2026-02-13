import React, { useState, useEffect } from 'react';
import ProdutoCard from '../components/ProdutoCard';
import FormularioProduto from '../components/FormularioProduto';

function CatalogoProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Simulação de API com useEffect
  useEffect(() => {
    // Simular carregamento de dados de uma API
    const carregarProdutos = () => {
      setTimeout(() => {
        const produtosIniciais = [
          {
            id: 1,
            nome: 'Smartphone Samsung Galaxy S24',
            preco: 3999.90,
            descricao: 'Tela AMOLED 6.2", Câmera 50MP, 256GB, 5G',
            imagem: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'
          },
          {
            id: 2,
            nome: 'Notebook Lenovo IdeaPad',
            preco: 2799.00,
            descricao: 'Intel Core i5, 8GB RAM, SSD 256GB, Tela 15.6"',
            imagem: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
          },
          {
            id: 3,
            nome: 'Fone de Ouvido Sony WH-1000XM5',
            preco: 1899.99,
            descricao: 'Cancelamento de ruído ativo, Bluetooth, 30h de bateria',
            imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
          },
          {
            id: 4,
            nome: 'Smart Watch Apple Watch Series 9',
            preco: 4299.00,
            descricao: 'GPS, Monitor cardíaco, Resistente à água, Tela Retina',
            imagem: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500'
          },
          {
            id: 5,
            nome: 'Tablet iPad Air',
            preco: 5499.00,
            descricao: 'Tela 10.9", Chip M1, 64GB, Wi-Fi + Cellular',
            imagem: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500'
          },
          {
            id: 6,
            nome: 'Câmera Canon EOS Rebel T7',
            preco: 3199.00,
            descricao: '24.1 MP, Wi-Fi, Full HD, Lente 18-55mm incluída',
            imagem: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500'
          }
        ];

        setProdutos(produtosIniciais);
        setCarregando(false);
      }, 2000); // Simula 2 segundos de carregamento
    };

    carregarProdutos();
  }, []); // Array vazio = executa apenas na montagem do componente

  const adicionarProduto = (novoProduto) => {
    setProdutos([novoProduto, ...produtos]);
    alert('Produto adicionado com sucesso! 🎉');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-800 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center text-white mb-12">
          <h1 className="text-5xl font-bold mb-3 drop-shadow-lg">🛒 Catálogo de Produtos</h1>
          <p className="text-xl opacity-90">Explore nossa coleção ou adicione novos produtos</p>
        </header>

        <FormularioProduto onAdicionarProduto={adicionarProduto} />

        {carregando ? (
          <div className="text-center text-white text-3xl animate-pulse">
            Carregando produtos...
          </div>
        ) : produtos.length === 0 ? (
          <div className="text-center text-white py-20">
            <h3 className="text-4xl font-bold mb-4">Nenhum produto encontrado</h3>
            <p className="text-xl opacity-90">Adicione o primeiro produto usando o formulário acima!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {produtos.map((produto) => (
              <ProdutoCard
                key={produto.id}
                nome={produto.nome}
                preco={produto.preco}
                imagem={produto.imagem}
                descricao={produto.descricao}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CatalogoProdutos;
