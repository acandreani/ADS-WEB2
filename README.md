# ADS-WEB2

### Encontro 15 — Testes

- [Lista 1 resolvida: plano por risco, validação e contrato HTTP](encontro-15/lista-01/README.md)
- [Teste de service: exemplo executável do caderno do aluno](encontro-15/teste-de-service/README.md)
- [Teste HTTP: exemplo executável com Express e Supertest](encontro-15/teste-http/README.md)

### Encontro 14 — Autenticação e autorização

- [Starter: tarefas privadas de Ana e Beto](encontro-14/starter/README.md)

### Encontro 13 — Persistência e migrações

- [Lista 2 — exercícios 4, 5 e 6: migrações, persistência e atualização otimista](encontro-13/lista-02/README.md)

- [Lista 1 — resolução dos três exercícios, com código e testes](encontro-13/lista-01/README.md)

- [A fronteira permite trocar o armazenamento — memória e Repository SQLite](encontro-13/repositorios-intercambiaveis/README.md)

### Encontro 12 — SQL e SQLite

- [Projeto independente, prática guiada e instruções](encontro-12/README.md)
- [Resoluções dos seis exercícios](encontro-12/solucoes/README.md)
- [Área de prática do aluno](encontro-12/aluno/exercicios.sql)

### Encontro 11 — Consumo de serviços externos

- [Starter — Catálogo e simulador de categorias](encontro-11/starter/README.md)

### Encontro 10 — Contrato da API

- [Starter — API com 27 tarefas para os exercícios](encontro-10/starter/README.md)

### Encontro 9 — Renderização de views

- [Mesma template EJS no cliente e no servidor, com comparação sem template](encontro-09/renderizacao-compartilhada/README.md)

Exercícios resolvidos da disciplina Desenvolvimento Web 2 do curso de
Tecnologia em Análise e Desenvolvimento de Sistemas.

## Organização

Cada solução fica em uma pasta própria, organizada por encontro e exercício.
Os projetos são independentes e possuem suas próprias instruções de execução.

## Soluções disponíveis

### Encontro 6 — Arquitetura em camadas

- [Exercício 3 — Atualizar em camadas](encontro-06/exercicio-03/README.md)

O exercício implementa `PATCH /tarefas/:id` com separação entre router,
controller, service e repository, injeção de dependências, validação e testes
automatizados.

### Encontro 7 — Validação e erros

- [Parte 2 — Tratamento central de erros](encontro-07/parte-02-erros/README.md)

O exemplo implementa validação, erros previstos, conflito, 404, JSON
malformado, request ID e proteção contra vazamento de detalhes internos.

### Encontro 8 — Interface como cliente da API

- [Texto 1 — Interface e API de tarefas](encontro-08/texto-01/README.md)
- [Lista 1, exercícios 2 e 3 — Estados da lista e conclusão de tarefas](encontro-08/lista-01-exercicios-02-03/README.md)

O projeto independente inclui uma interface HTML/CSS/JavaScript, servidor
Express e testes. O formulário cria tarefas por `POST /tarefas` e a página
atualiza a lista com `GET /tarefas`.

A solução da Lista 1 acrescenta estados de carregamento e erro, bloqueio do
botão durante a criação e um checkbox que envia `PATCH` e volta ao valor
anterior se a atualização falhar.
