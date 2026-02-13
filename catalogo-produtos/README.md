# 🛒 Catálogo de Produtos - React + Vite

Aplicação front-end desenvolvida com React para exibir e gerenciar um catálogo de produtos.

## 📋 Requisitos Implementados

✅ **Estrutura do Projeto**
- Criado com Vite
- Organização em pastas: `components/`, `pages/`, `src/`

✅ **Componentes Reutilizáveis**
- `ProdutoCard` - Exibe informações do produto via props
- `FormularioProduto` - Formulário para adicionar produtos

✅ **Listagem Dinâmica**
- State gerencia lista de produtos
- Renderização com `.map()`

✅ **Formulário Controlado**
- Todos os campos controlados por state
- Validação de campos obrigatórios (nome, preço, descrição)

✅ **Simulação de API**
- `useEffect` simula carregamento inicial
- Loading state com mensagem "Carregando..."

## 🚀 Como Rodar o Projeto

### Pré-requisitos

Certifique-se de ter instalado:
- [Node.js](https://nodejs.org/) (versão 16 ou superior)
- npm (vem com o Node.js) ou yarn

### Passo 1: Instalar Dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

ou se preferir usar yarn:

```bash
yarn install
```

### Passo 2: Rodar o Servidor de Desenvolvimento

```bash
npm run dev
```

ou com yarn:

```bash
yarn dev
```

### Passo 3: Acessar a Aplicação

Abra seu navegador e acesse:

```
http://localhost:5173
```

## 📦 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Preview do build de produção

## 🏗️ Estrutura de Pastas

```
catalogo-produtos/
├── public/
├── src/
│   ├── components/
│   │   ├── ProdutoCard.jsx
│   │   └── FormularioProduto.jsx
│   ├── pages/
│   │   └── CatalogoProdutos.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Funcionalidades

- ✨ Design moderno com gradientes e animações
- 📱 Totalmente responsivo
- 🖼️ Suporte a imagens via URL
- 💰 Formatação automática de preço (R$)
- ✅ Validação de formulário
- 🔄 Limpeza automática após adicionar produto
- ⏱️ Simulação de loading (2 segundos)

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS utilitário
- **JavaScript (ES6+)** - Linguagem de programação

## 📚 Conceitos React Aplicados

- ✅ Componentes funcionais
- ✅ JSX
- ✅ Props
- ✅ useState Hook
- ✅ useEffect Hook
- ✅ Formulários controlados
- ✅ Renderização condicional
- ✅ Listas e keys
- ✅ Event handlers

## 🎯 Como Usar

1. Aguarde o carregamento inicial dos produtos (2 segundos)
2. Explore os produtos exibidos no catálogo
3. Preencha o formulário para adicionar novos produtos
4. Campos obrigatórios: Nome, Preço e Descrição
5. URL da imagem é opcional
6. Clique em "Adicionar Produto" para incluir no catálogo

## 📝 Notas

- Os produtos iniciais são carregados via simulação de API
- Novos produtos são adicionados no topo da lista
- Imagens são carregadas via URL (use URLs públicas)
- Se não informar imagem, será exibido um ícone padrão (📦)

## 🤝 Contribuindo

Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Adicionar novas funcionalidades

---

Desenvolvido como projeto de aprendizado React ⚛️
