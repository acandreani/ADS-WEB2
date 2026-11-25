import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scryptSync } from 'node:crypto';

// Banco descartável por execução; não use dados reais na prática.
export function abrirBanco() {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE usuarios (
      id INTEGER PRIMARY KEY, nome TEXT NOT NULL,
      email TEXT NOT NULL COLLATE NOCASE UNIQUE, senha_hash TEXT NOT NULL
    );
    CREATE TABLE tarefas (
      id INTEGER PRIMARY KEY, titulo TEXT NOT NULL,
      concluida INTEGER NOT NULL DEFAULT 0 CHECK(concluida IN (0,1)),
      usuario_id INTEGER NOT NULL REFERENCES usuarios(id)
    );
  `);
  const conta = db.prepare('INSERT INTO usuarios(nome,email,senha_hash) VALUES (?,?,?)');
  const tarefa = db.prepare('INSERT INTO tarefas(titulo,usuario_id) VALUES (?,?)');
  for (const [nome, titulo] of [['Ana','Preparar a apresentação'], ['Beto','Revisar o relatório']]) {
    // Somente para popular a base local antes de iniciar o servidor HTTP.
    const salt = randomBytes(16);
    const hash = scryptSync('Aula14-' + nome + '-local', salt, 64);
    const { lastInsertRowid } = conta.run(nome, nome.toLowerCase() + '@example.test',
      salt.toString('hex') + ':' + hash.toString('hex'));
    tarefa.run(titulo, lastInsertRowid);
  }
  return db;
}
