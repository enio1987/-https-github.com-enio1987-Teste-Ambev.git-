# Testes Automatizados com Cypress — ServeRest - Ambev

Projeto de automação de testes E2E (interface) e integração com API utilizando **Cypress** na aplicação **ServeRest** (`https://front.serverest.dev` e `https://serverest.dev`).

## Funcionalidades e cenários cobertos

* **Cadastro de Usuários (UI + API)**
  * Cadastro de novos usuários com geração dinâmica de dados (e-mail/nome únicos) para evitar conflito em execuções repetidas.
  * Validação de tentativa de cadastro com e-mail já utilizado (mensagem de erro na tela e tratamento/log de status `400` na API).
  * Monitoramento e validação de requisições em `https://serverest.dev/usuarios` (`POST` retornando `201` ou `400` e `GET` para conferência).
  * Navegação entre telas de cadastro e login.
* **Login (UI + API)**
  * Autenticação via interface com comando customizado `cy.login(email, password)`.
  * Validação de `POST https://serverest.dev/login` e consulta de usuários via `GET https://serverest.dev/usuarios`.
* **Pesquisa e Gerenciamento de Produtos**
  * Busca de múltiplos produtos no campo `[data-testid="pesquisar"]` com limpeza de campo entre consultas e uso de aliases.
  * Visualização de detalhes do produto, adição à lista, limpeza da listagem e incremento de contador.

## Estrutura do projeto

```text
cypress/
├── e2e/
│   ├── cadastro.cy.js          # Cenários da página de cadastro
│   ├── login.cy.js             # Cenários de autenticação e validação de API
│   └── produtos.cy.js          # Pesquisa, detalhes, lista e contador de produtos
├── support/
│   ├── commands.js             # Comandos customizados (cy.login, cy.cadastro, etc.)
│   └── e2e.js                  # Configurações globais do suporte
├── fixtures/                   # Massas de dados estáticas (quando aplicável)
└── cypress.config.js           # Configurações do Cypress