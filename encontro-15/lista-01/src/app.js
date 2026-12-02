import express from 'express';
import { randomUUID } from 'node:crypto';
import { AppError } from './tarefas-service.js';

const caminho = '/api/v1/tarefas';

export function criarApp({ service, identificarUsuario }) {
  const app = express();
  app.use((_req, res, next) => {
    res.locals.requestId = randomUUID();
    res.set('X-Request-Id', res.locals.requestId);
    next();
  });
  app.use(express.json());

  const usuario = req => {
    const id = identificarUsuario(req);
    if (!Number.isSafeInteger(id) || id < 1) {
      throw new AppError(401, 'AUTENTICACAO_NECESSARIA', 'Autenticação necessária.');
    }
    return id;
  };

  app.post(caminho, (req, res) => {
    const tarefa = service.criar(req.body, usuario(req));
    res.location(caminho + '/' + tarefa.id).status(201).json(tarefa);
  });
  app.get(caminho + '/:id', (req, res) => {
    res.json(service.buscar(Number(req.params.id), usuario(req)));
  });
  app.patch(caminho + '/:id', (req, res) => {
    res.json(service.atualizar(Number(req.params.id), req.body, usuario(req)));
  });
  app.delete(caminho + '/:id', (req, res) => {
    service.remover(Number(req.params.id), usuario(req));
    res.status(204).end();
  });

  app.use((_req, _res, next) => {
    next(new AppError(404, 'ROTA_NAO_ENCONTRADA', 'Rota não encontrada.'));
  });
  app.use((erro, _req, res, _next) => {
    const appError = erro instanceof AppError;
    const jsonInvalido = erro.type === 'entity.parse.failed';
    res.status(appError ? erro.status : jsonInvalido ? 400 : 500).json({
      codigo: appError ? erro.codigo : jsonInvalido ? 'JSON_INVALIDO' : 'ERRO_INTERNO',
      mensagem: appError ? erro.message : jsonInvalido ? 'JSON inválido.' : 'Erro interno.',
      requestId: res.locals.requestId
    });
  });

  return app;
}
