export function criarTarefasService(repository) {
  return {
    async criar(dados, usuarioId) {
      const titulo = typeof dados?.titulo === 'string' ? dados.titulo.trim() : '';

      if (titulo.length < 3 || titulo.length > 120) {
        throw Object.assign(new Error('O título deve ter de 3 a 120 caracteres.'), {
          codigo: 'VALIDACAO_FALHOU',
          status: 400
        });
      }

      return repository.inserir({ titulo, concluida: false, usuarioId });
    }
  };
}
