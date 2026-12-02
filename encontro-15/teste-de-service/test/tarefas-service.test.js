import test from 'node:test';
import assert from 'node:assert/strict';
import { criarTarefasService } from '../src/services/tarefas-service.js';

test('criar normaliza titulo e inicia pendente', async () => {
  const inseridos = [];
  const repository = {
    inserir: async (dados) => {
      inseridos.push(dados);
      return { id: 1, ...dados };
    }
  };
  const service = criarTarefasService(repository);

  const tarefa = await service.criar({ titulo: '  Testar  ' }, 7);

  assert.equal(tarefa.titulo, 'Testar');
  assert.equal(tarefa.concluida, false);
  assert.deepEqual(inseridos[0], {
    titulo: 'Testar', concluida: false, usuarioId: 7
  });
});
