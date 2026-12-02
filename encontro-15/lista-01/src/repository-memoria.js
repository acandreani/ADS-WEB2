export function criarRepositoryMemoria() {
  const tarefas = new Map();
  let proximoId = 1;

  return {
    inserir(dados) {
      return this.salvar({ id: proximoId++, ...dados });
    },
    buscar(id, usuarioId) {
      const tarefa = tarefas.get(id);
      return tarefa?.usuarioId === usuarioId ? { ...tarefa } : null;
    },
    salvar(tarefa) {
      tarefas.set(tarefa.id, { ...tarefa });
      return { ...tarefa };
    },
    remover(id) {
      tarefas.delete(id);
    }
  };
}
