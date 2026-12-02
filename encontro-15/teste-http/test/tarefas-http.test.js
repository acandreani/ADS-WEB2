import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { criarApp } from '../src/app.js';

test('POST /api/v1/tarefas responde 201', async () => {
  // Simula o resultado do caso de uso para um usuário já autenticado.
  // Este exemplo não implementa nem testa a autenticação.
  const serviceFakeAutenticado = {
    async criar({ titulo }) {
      return { id: 1, titulo, concluida: false };
    }
  };

  const app = criarApp({ tarefasService: serviceFakeAutenticado });
  const resposta = await request(app)
    .post('/api/v1/tarefas')
    .send({ titulo: 'Cobrir contrato' })
    .expect(201)
    .expect('Content-Type', /json/);

  assert.equal(resposta.body.titulo, 'Cobrir contrato');
  assert.match(resposta.headers.location, /\/tarefas\/1$/);
});
