const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let produtos = [
    { _id: 1, nome: 'Tijolo', qtdeEstoque: 1000, preco: 0.90 },
    { _id: 2, nome: 'Cimento', qtdeEstoque: 200, preco: 25.00 },
];

class Produto {
    constructor(id, nome, qtdeEstoque, preco) {
        this._id = id;
        this.nome = nome;
        this.qtdeEstoque = qtdeEstoque;
        this.preco = preco;
    }
}

app.get('/', (req, res, next) => {
    res.json({ apiName: 'Catálogo de Produtos!', greetingMessage: 'Bem-Vindo!' });
})


app.post('/produtos', (req, res, next) => {
    try {
        if (req.body.nome) {
            const { nome, qtdeEstoque, preco } = req.body;
            const id = produtos.length > 0 ? produtos[produtos.length - 1]._id + 1 : 1;
            const novoProduto = new Produto(id, nome, qtdeEstoque, preco);
            produtos.push(novoProduto);
            res.json({ message: 'Produto cadastrado com sucesso!' });
        } else {
            res.json({ message: 'Dados incorretos. NÃO FOI POSSÍVEL cadastrar o produto!' });
        }
    } catch (error) {
        res.status(400).json({ erro: `${error}` });
    }
})


app.get('/produtos', (req, res, next) => { 
    res.json(produtos); 
})

app.get('/produtos/:id', (req, res, next) => {
    try {
        if (req.params.id) {
            const id = parseInt(req.params.id);
            const produto = produtos.find(elemento => elemento._id === id);
            if (produto) {
                res.json(produto);
            }
            else {
                res.json({ message: 'Produto não encontrado!' });
            }
        }
    } catch (error) {
        res.status(400).json({ erro: `${error}` });
    }
})


app.put('/produtos/:id', (req, res, next) => {
    try {
        if (req.params.id) {
            const id = parseInt(req.params.id);
            const { nome, qtdeEstoque, preco } = req.body; 
            const produto = produtos.find(elemento => elemento._id === id);
            if (produto) {
                produto.nome = nome;
                produto.qtdeEstoque = qtdeEstoque;
                produto.preco = preco;
                res.json({ message: 'Produto alterado com sucesso!' });
            }
            else {
                res.json({ message: 'Produto não encontrado!' });
            }
        }
    } catch (error) {
        res.status(400).json({ erro: `${error}` });
    }
})


app.delete('/produtos/:id', (req, res, next) => {
    try {
        if (req.params.id) {
            if (req.params.id) {
                const id = parseInt(req.params.id);
                produtos = produtos.filter((elemento) => elemento._id !== id);
                console.log("produtos: ",JSON.stringify(produtos));
                res.json({ message: 'Produto excluído com sucesso!' });
            }
            else {
                res.json({ message: 'Dados incorretos. NÃO FOI POSSÍVEL excluir o produto!' });
            }
        }
    } catch (error) {
        res.status(400).json({ erro: `${error}` });
    }
})


app.listen(port, () => {
    console.log(`API "Catálogo de Produtos" rodando na porta ${port}`)
});
