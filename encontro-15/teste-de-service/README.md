# Encontro 15: teste de service

Exemplo funcional da seção **Teste de service** do caderno do aluno. O arquivo
`test/tarefas-service.test.js` reproduz o teste do caderno. A implementação
de `criarTarefasService` está em `src/services/tarefas-service.js`.

Na raiz da sua cópia do ADS-WEB2, com Node.js 20 ou superior:

```sh
cd encontro-15/teste-de-service
node --test
```

Também funciona com `npm test`. Não precisa executar `npm install`, iniciar
servidor, abrir banco de dados ou acessar a internet.

O teste monta um repository falso cujo método `inserir` registra o que recebe
e devolve a tarefa com ID 1. Em seguida, chama o service real com o título
`'  Testar  '` e o usuário 7. As asserções verificam se o título volta sem
espaços nas extremidades, se a tarefa começa pendente e se o repository recebeu
os dados normalizados com o ID do usuário. O teste não verifica persistência:
o fake apenas registra a chamada.

Para ver uma regressão aparecer, retire temporariamente o `.trim()` do service
e execute o teste de novo. A comparação do título falhará. Recoloque o
`.trim()` e confirme que o teste volta a passar.
