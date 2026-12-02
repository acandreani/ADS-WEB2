import express from 'express';

export function criarApp({ tarefasService }) {
  const app = express();
  app.use(express.json());

  app.post('/api/v1/tarefas', async (req, res) => {
    const tarefa = await tarefasService.criar(req.body);
    res.location('/api/v1/tarefas/' + tarefa.id).status(201).json(tarefa);
  });

  return app;
}
