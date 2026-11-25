import { abrirBanco } from './banco.js';
import { criarApp } from './app.js';

const banco = abrirBanco();
const app = criarApp(banco);
const porta = Number(process.env.PORT ?? 3014);
app.listen(porta, '127.0.0.1', () => {
  console.log('Tarefas privadas: http://127.0.0.1:' + porta + '/saude');
});
