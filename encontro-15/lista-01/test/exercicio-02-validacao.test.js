import test from 'node:test';
import assert from 'node:assert/strict';
import { AppError, criarTarefasService } from '../src/tarefas-service.js';

// Protege o risco de gravar título inválido ou de alterar os dados de uma criação válida.
test('tabela de validação do título', async t => {
  for (const [caso, dados, esperado] of [
    ['ausente', {}, null],
    ['numérico', { titulo: 42 }, null],
    ['curto', { titulo: 'ab' }, null],
    ['longo', { titulo: 'a'.repeat(121) }, null],
    ['só espaços', { titulo: '   ' }, null],
    ['válido', { titulo: '  Testar  ' }, 'Testar']
  ]) {
    await t.test(caso, () => {
      const chamadas = [];
      const service = criarTarefasService({
        inserir(dados) {
          chamadas.push(dados);
          return { id: 1, ...dados };
        }
      });

      if (esperado === null) {
        assert.throws(() => service.criar(dados, 7), erro =>
          erro instanceof AppError && erro.codigo === 'VALIDACAO_FALHOU' && erro.status === 400);
        assert.equal(chamadas.length, 0);
      } else {
        const registro = { titulo: esperado, concluida: false, usuarioId: 7 };
        assert.deepEqual(service.criar(dados, 7), { id: 1, ...registro });
        assert.deepEqual(chamadas, [registro]);
      }
    });
  }
});
