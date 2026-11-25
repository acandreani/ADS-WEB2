# Encontro 14: tarefas privadas

Projeto-base individual das duas listas do caderno 14. Você vai implementar cadastro, login, logout e acesso a tarefas privadas. O servidor já inicia com Express, sessões em memória e um banco SQLite descartável. Não precisa do código do encontro 13.

## Como começar

Com Node.js 24 ou superior, abra um terminal na raiz de sua cópia do ADS-WEB2:

```sh
cd encontro-14/starter
npm ci
npm test
npm start
```

Em outro terminal, execute `curl -i http://127.0.0.1:3014/saude`: a resposta esperada é 200 e `{"ok":true}`. Consulte também `http://127.0.0.1:3014/api/v1/tarefas`: sem sessão, o resultado deve ser 401. Antes da sua implementação, cadastro e login respondem 501 (exercício pendente); as rotas privadas ficam fechadas. Os testes iniciais verificam a base de dados e esse bloqueio, não a conclusão das listas.

## Contas fictícias para uso somente no laboratório

| Conta | Email | Senha de demonstração | Tarefa inicial |
| --- | --- | --- | --- |
| Ana | ana@example.test | Aula14-Ana-local | 1: Preparar a apresentação |
| Beto | beto@example.test | Aula14-Beto-local | 2: Revisar o relatório |

Use uma terceira conta para testar o cadastro. A coluna `usuarios.senha_hash` guarda salt e derivação; as senhas acima são exemplos públicos para a aula. Reiniciar o processo descarta as sessões e restaura os dados iniciais. O servidor só escuta no seu computador. Não use dados reais nem publique a aplicação em produção.

## Onde trabalhar

Leia `src/banco.js` para conhecer as tabelas e `src/app.js` para ver as rotas e a configuração do cookie. Comece a implementação em `src/atividades.js`. Você pode extrair o service e o repository em módulos próprios conforme implementar as operações. A sessão identifica o usuário; a identidade não deve vir do corpo do pedido.

| Exercício | Entrega |
| --- | --- |
| 1. Classifique cenários | Registre e justifique os status pedidos no caderno. |
| 2. Cadastro seguro | Implemente `POST /cadastro` com nome, email e senha. Teste duplicidade de email e inspecione o DTO, o registro e o log. |
| 3. Login e logout | Implemente `POST /login` e `POST /logout`. Para testar o logout autenticado, complete também a verificação da sessão em `exigirAutenticacao`. |
| 4. Proteja o CRUD | Complete o middleware e os cinco handlers de `/api/v1/tarefas`. Nas rotas com ID, use `/api/v1/tarefas/:id`. Valide com duas sessões. |
| 5. Fixação e cookie | Depois do login, inspecione os atributos do cookie e explique a troca do identificador. Secure fica desativado no HTTP local; compare com a configuração para HTTPS. |
| 6. Ameaças e controles | Preencha a tabela proposta no caderno usando o que sua aplicação de fato implementa. |

Depois de implementar o login, guarde os cookies em dois arquivos separados. Exemplo para Ana (Bash):

```sh
curl -i -c ana.txt -H 'Content-Type: application/json' \
  -d '{"email":"ana@example.test","senha":"Aula14-Ana-local"}' \
  http://127.0.0.1:3014/login
curl -i -b ana.txt http://127.0.0.1:3014/api/v1/tarefas/1
```

Repita com Beto e `beto.txt`, mantendo o ID da tarefa de Ana. Ao terminar o CRUD, confira se só Ana consegue consultar e alterar sua tarefa. Depois de uma operação recusada, volte à sessão de Ana e verifique se os dados continuam intactos. Anote os resultados HTTP, sem copiar senhas ou valores dos cookies para o relatório. Ao final da aula, encerre com Ctrl+C e descarte os arquivos de cookies.
