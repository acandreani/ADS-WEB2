// db é a conexão SQLite aberta por criarApp. Acesse-a com db.prepare(...).
// Troque cada resposta 501 pela implementação do exercício correspondente.
export function atividades(db) {
  const pendente = numero => (_req, res) => res.status(501).json({ exercicio: numero });
  return {
    cadastrar: pendente(2), // validar, derivar a senha e devolver apenas o DTO público
    login: pendente(3),     // conferir a credencial e regenerar a sessão
    logout: pendente(3),    // destruir a sessão e limpar o cookie
    exigirAutenticacao(_req, res, _next) {
      // Ex. 4: chame next() SOMENTE se a sessão identificar um usuário.
      res.status(401).json({ mensagem: 'Autenticacao necessaria' });
    },
    // Ex. 4: implemente o acesso ao banco usando o usuário da sessão em cada operação.
    listar: pendente(4),
    criar: pendente(4),
    buscar: pendente(4),
    atualizar: pendente(4),
    remover: pendente(4)
  };
}
