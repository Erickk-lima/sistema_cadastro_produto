// Simulação de banco de dados em memória para facilitar a execução na apresentação
const bancoDeDados = [];
let proximoId = 1;

class ProdutoRepository {
  salvar(produto) {
    produto.id = proximoId++;
    bancoDeDados.push(produto);
    return produto;
  }

  listarTodos() {
    return bancoDeDados;
  }
}

module.exports = new ProdutoRepository();