import test from 'node:test';
import assert from 'node:assert/strict';
import { abrirBanco } from '../src/banco.js';
import { criarApp } from '../src/app.js';

test('cada conta começa com uma tarefa e uma derivação com salt', t => {
  const db = abrirBanco();
  t.after(() => db.close());
  const linhas = db.prepare('SELECT u.nome,u.senha_hash,t.id FROM usuarios u JOIN tarefas t ON u.id=t.usuario_id ORDER BY t.id').all();
  assert.deepEqual(linhas.map(r => [r.nome, r.id]), [['Ana',1],['Beto',2]]);
  for (const linha of linhas) assert.match(linha.senha_hash, /^[0-9a-f]{32}:[0-9a-f]{128}$/);
});

test('API responde e todo o CRUD recusa pedidos sem sessão', async t => {
  const db = abrirBanco();
  const server = criarApp(db).listen(0,'127.0.0.1');
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    db.close();
  });
  await new Promise((ok, falha) => server.once('listening',ok).once('error',falha));
  const base = 'http://127.0.0.1:' + server.address().port;
  const saude = await fetch(base + '/saude');
  assert.equal(saude.status, 200);
  assert.equal(saude.headers.get('set-cookie'), null);
  assert.deepEqual(await saude.json(), { ok: true });
  for (const [metodo, sufixo] of [['GET',''],['POST',''],['GET','/1'],['PATCH','/1'],['DELETE','/1']]) {
    const r = await fetch(base + '/api/v1/tarefas' + sufixo,{ method: metodo });
    assert.equal(r.status,401,metodo + ' ' + sufixo);
  }
});
