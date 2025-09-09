const express = require('express');
const path = require('path');
const app = express();
const PORT = 4500;

// Middleware para servir arquivos estáticos
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Dados dos produtos
const produtos = {
  sabores: [
    { id: 1, nome: 'Margherita', preco: 25.90, imagem: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=300' },
    { id: 2, nome: 'Pepperoni', preco: 28.90, imagem: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=300' },
    { id: 3, nome: 'Quatro Queijos', preco: 32.90, imagem: 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=300' },
    { id: 4, nome: 'Calabresa', preco: 26.90, imagem: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=300' },
    { id: 5, nome: 'Portuguesa', preco: 30.90, imagem: 'https://images.pexels.com/photos/1049626/pexels-photo-1049626.jpeg?auto=compress&cs=tinysrgb&w=300' }
  ],
  tamanhos: [
    { id: 1, nome: 'Pequena', multiplicador: 0.8, imagem: 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=200' },
    { id: 2, nome: 'Média', multiplicador: 1.0, imagem: 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=250' },
    { id: 3, nome: 'Grande', multiplicador: 1.3, imagem: 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=300' }
  ],
  adicionais: [
    { id: 1, nome: 'Borda Recheada', preco: 8.90, imagem: 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=150' },
    { id: 2, nome: 'Refrigerante 2L', preco: 7.50, imagem: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=150' },
    { id: 3, nome: 'Batata Frita', preco: 12.90, imagem: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=150' }
  ]
};

// Rotas
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/cardapio', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'cardapio.html'));
});

app.get('/pedido', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pedido.html'));
});

// API para obter dados dos produtos
app.get('/api/produtos', (req, res) => {
  res.json(produtos);
});

// API para processar pedido
app.post('/api/pedido', (req, res) => {
  const { sabor, tamanho, adicionais } = req.body;
  
  const saborSelecionado = produtos.sabores.find(s => s.id == sabor);
  const tamanhoSelecionado = produtos.tamanhos.find(t => t.id == tamanho);
  const adicionaisSelecionados = produtos.adicionais.filter(a => adicionais && adicionais.includes(a.id.toString()));
  
  let valorTotal = 0;
  
  if (saborSelecionado && tamanhoSelecionado) {
    valorTotal = saborSelecionado.preco * tamanhoSelecionado.multiplicador;
  }
  
  adicionaisSelecionados.forEach(adicional => {
    valorTotal += adicional.preco;
  });
  
  const pedido = {
    sabor: saborSelecionado,
    tamanho: tamanhoSelecionado,
    adicionais: adicionaisSelecionados,
    valorTotal: valorTotal.toFixed(2)
  };
  
  res.json(pedido);
});

app.listen(PORT, () => {
  console.log(`🍕 Pizzaria Veloso rodando em http://localhost:${PORT}`);
});