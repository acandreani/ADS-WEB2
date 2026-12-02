export class AppError extends Error {
  constructor(status, codigo, mensagem) {
    super(mensagem);
    this.name = 'AppError';
    this.status = status;
    this.codigo = codigo;
  }
}

function validarTitulo(dados) {
  const titulo = typeof dados?.titulo === 'string' ? dados.titulo.trim() : '';
  if (titulo.length < 3 || titulo.length > 120) {
    throw new AppError(400, 'VALIDACAO_FALHOU', 'O título deve ter de 3 a 120 caracteres.');
  }
  return titulo;
}

export function criarTarefasService(repository) {
  function exigirTarefa(id, usuarioId) {
    const tarefa = repository.buscar(id, usuarioId);
    if (!tarefa) throw new AppError(404, 'TAREFA_NAO_ENCONTRADA', 'Tarefa não encontrada.');
    return tarefa;
  }

  return {
    criar(dados, usuarioId) {
      return repository.inserir({ titulo: validarTitulo(dados), concluida: false, usuarioId });
    },
    buscar: exigirTarefa,
    atualizar(id, dados, usuarioId) {
      const titulo = validarTitulo(dados);
      const tarefa = exigirTarefa(id, usuarioId);
      return repository.salvar({ ...tarefa, titulo });
    },
    remover(id, usuarioId) {
      const tarefa = exigirTarefa(id, usuarioId);
      repository.remover(tarefa.id);
    }
  };
}
