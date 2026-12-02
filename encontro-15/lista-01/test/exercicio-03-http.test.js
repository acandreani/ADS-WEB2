import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { criarApp } from '../src/app.js';
import { criarTarefasService } from '../src/tarefas-service.js';
import { criarRepositoryMemoria } from '../src/repository-memoria.js';

const caminho = '/api/v1/tarefas';
function preparar() {
  const service = criarTarefasService(criarRepositoryMemoria());
  const app = criarApp({ service, identificarUsuario: () => 7 });
  return { api: request(app), service };
}

function conferirErro(resposta, codigo) {
  assert.match(resposta.headers['content-type'], /json/);
  assert.equal(resposta.body.codigo, codigo);
  assert.equal(typeof resposta.body.mensagem, 'string');
  assert.ok(resposta.body.mensagem.trim());
  assert.match(resposta.body.requestId, /^[0-9a-f-]{36}$/i);
  assert.equal(resposta.body.requestId, resposta.headers['x-request-id']);
}

// Protege o risco de quebrar status, JSON ou endereço da tarefa criada.
test('POST devolve 201, tarefa e Location', async () => {
  const { api } = preparar();
  const res = await api.post(caminho).send({ titulo: '  Revisar testes  ' })
    .expect(201).expect('Content-Type', /json/).expect('Location', caminho + '/1');

  assert.deepEqual(res.body, { id: 1, titulo: 'Revisar testes', concluida: false, usuarioId: 7 });
});

// Protege o risco de devolver sucesso ou um erro sem identificador para tarefa ausente.
test('GET de tarefa ausente devolve 404 com request ID', async () => {
  const { api } = preparar();
  conferirErro(await api.get(caminho + '/99').expect(404), 'TAREFA_NAO_ENCONTRADA');
});

// Protege o risco de devolver corpo com 204 ou manter o registro após a exclusão.
test('DELETE devolve 204 sem corpo e remove a tarefa', async () => {
  const { api, service } = preparar();
  const tarefa = service.criar({ titulo: 'Remover tarefa' }, 7);
  const url = caminho + '/' + tarefa.id;
  const res = await api.delete(url).expect(204);
  assert.equal(res.text, '');
  conferirErro(await api.get(url).expect(404), 'TAREFA_NAO_ENCONTRADA');
});

// Protege o risco de gravar título vazio ou perder o código de validação no HTTP.
test('PATCH inválido devolve 400 com request ID e preserva a tarefa', async () => {
  const { api, service } = preparar();
  const tarefa = service.criar({ titulo: 'Título original' }, 7);
  const url = caminho + '/' + tarefa.id;
  const res = await api.patch(url).send({ titulo: '   ' }).expect(400);
  conferirErro(res, 'VALIDACAO_FALHOU');
  const leitura = await api.get(url).expect(200);
  assert.equal(leitura.body.titulo, tarefa.titulo);
});
