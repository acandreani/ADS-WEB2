import express from 'express';
import session from 'express-session';
import { randomBytes } from 'node:crypto';
import { atividades } from './atividades.js';

export function criarApp(db) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));
  app.use(session({
    name: 'tarefas-aula14.sid',
    secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
    resave: false, saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production', maxAge: 30 * 60 * 1000 }
  }));
  const a = atividades(db);
  app.get('/saude', (_req, res) => res.json({ ok: true }));
  app.post('/cadastro', a.cadastrar);
  app.post('/login', a.login);
  app.post('/logout', a.exigirAutenticacao, a.logout);
  const rotas = express.Router();
  rotas.use(a.exigirAutenticacao);
  rotas.route('/').get(a.listar).post(a.criar);
  rotas.route('/:id').get(a.buscar).patch(a.atualizar).delete(a.remover);
  app.use('/api/v1/tarefas', rotas);
  app.use((erro, _req, res, _next) => {
    // Não registre o corpo da requisição, o cookie nem o erro bruto.
    const status = erro.status === 400 || erro.status === 413 ? erro.status : 500;
    res.status(status).json({ mensagem: status === 500 ? 'Erro interno' : 'Corpo invalido' });
  });
  return app;
}
