const produtoService = require('../services/ProdutoService');

class ProdutoController {
  async criar(req, res) {
    try {
      const { nome, preco } = req.body;
      const produtoCriado = await produtoService.cadastrarProduto(nome, Number(preco));
      return res.status(201).json(produtoCriado);
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }

  listar(req, res) {
    const lista = produtoService.obterTodos();
    return res.status(200).json(lista);
  }
}

module.exports = new ProdutoController();