# Encontro 15: Lista 1 resolvida

A lista trata de duas perguntas diferentes: a regra de negócio está correta? A API comunica o resultado conforme o contrato HTTP? Use o teste de unidade para responder à primeira pergunta e o Supertest para a segunda.

## Como executar

Com Node.js 20 ou superior, na raiz da sua cópia do ADS-WEB2:

```sh
cd encontro-15/lista-01
npm ci
npm test
```

O projeto é independente dos demais exemplos. A instalação baixa as dependências; os testes não consultam serviços externos. O Supertest usa uma porta local temporária, sem exigir que você inicie um servidor. Cada teste HTTP cria seu próprio app e repositório em memória. A identidade fixa do usuário 7 é injetada pelo teste: esta suíte não implementa nem verifica login.

## Exercício 1: plano por risco

| Comportamento | Nível escolhido | Por quê |
| --- | --- | --- |
| Criação | Unidade do service e um teste HTTP de sucesso | A unidade detecta validação ou normalização incorreta e confere o que chega ao repositório. O teste HTTP confirma 201, JSON e Location. |
| Autorização | Unidade do service e teste HTTP do middleware | Use duas identidades na unidade para cobrir a regra de acesso. No HTTP, confira se a identidade se origina da sessão e se pedidos sem sessão são recusados. |
| Repositório | Integração com SQLite em memória | Execute esquema e consultas reais para detectar erros de SQL, mapeamento ou filtro por proprietário que um fake não revelaria. |
| Serviço externo | Unidade do adaptador com client ou fetch injetado; poucos testes de integração | Simule sucesso, ausência, falha e timeout sem chamar a API pública. Use a integração para validar pontos como o formato da resposta externa. |

O plano inclui níveis de teste que a lista pede para justificar. A suíte abaixo implementa os exercícios 2 e 3; não substitui os testes de sessão, SQLite ou integração com serviços externos.

## Exercício 2: tabela de validação

Em [exercicio-02-validacao.test.js](test/exercicio-02-validacao.test.js), cada linha da tabela vira um subteste. Títulos ausentes, numéricos, curtos, longos e compostos só de espaços devem produzir um `AppError` com código `VALIDACAO_FALHOU` e status 400 sem chamar o repositório. O caso válido verifica que a criação remove espaços nas pontas e grava uma tarefa pendente para o usuário informado.

## Exercício 3: contrato HTTP do CRUD

Em [exercicio-03-http.test.js](test/exercicio-03-http.test.js), o Express e o service são reais; o armazenamento é em memória.

- `POST /api/v1/tarefas`: 201, JSON com a tarefa e `Location` apontando para o recurso criado.
- `GET /api/v1/tarefas/99`: 404 quando a tarefa não existe.
- `DELETE /api/v1/tarefas/:id`: 204 sem corpo. Um GET posterior confirma a remoção.
- `PATCH /api/v1/tarefas/:id`: 400 para título composto só de espaços. Um GET posterior confirma que o título não mudou.

Nos erros, a suíte confere o código, a mensagem e o `requestId`, que deve coincidir com o cabeçalho `X-Request-Id`. Não há comparação com um UUID fixo.

## Checkpoint

Considere o PATCH inválido. Ele protege contra a gravação de um título vazio. Express e service executam o fluxo real, enquanto a identidade e o armazenamento são controlados pelo teste. Se o service passasse a aceitar espaços como título, a asserção de 400 falharia; se o servidor recusasse a requisição depois de gravar o título, a leitura final revelaria a alteração.

Veja o [registro das execuções](evidencia.txt).
