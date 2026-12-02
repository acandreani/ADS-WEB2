# Encontro 15: teste HTTP

Exemplo executável da seção **Teste HTTP** do caderno do aluno. A rota do
Express recebe o JSON e chama o service injetado. O teste usa um service
falso para devolver uma tarefa com ID 1, sem precisar de SQLite nem de outro
encontro. Não há implementação de autenticação neste exemplo.

Com Node.js 20 ou superior, na raiz da sua cópia do ADS-WEB2:

```sh
cd encontro-15/teste-http
npm ci
npm test
```

Não inicie um servidor à parte. `criarApp` apenas devolve o app; o
Supertest usa uma porta temporária para exercitar a rota.

O teste em `test/tarefas-http.test.js` envia `POST /api/v1/tarefas` com o
título `Cobrir contrato` e verifica quatro partes da resposta: status 201,
tipo JSON, título no corpo e cabeçalho `Location` apontando para a tarefa 1.
A rota real está em `src/app.js`. Para ver o teste detectar uma quebra no
contrato, troque temporariamente o status de 201 para 200 e rode novamente.
