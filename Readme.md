# BugBank - Automação de Testes com Playwright

Suíte de testes end-to-end para o [BugBank](https://bugbank.netlify.app/), aplicação
fictícia de banco usada para prática de testes/automação.

## Stack

- [Playwright](https://playwright.dev/) + TypeScript
- Page Object Model (POM)
- GitHub Actions (CI)
- [Allure Report](https://allurereport.org/) (relatório visual detalhado)

## Estrutura do projeto

```
bugbank-playwright/
├── .github/workflows/     # Pipeline de CI (roda os testes a cada push)
├── pages/                 # Page Objects (LoginPage, RegisterPage)
├── tests/                 # Specs de teste
├── utils/                 # Fábricas de dados de teste
├── fixtures.ts            # Fixtures customizadas (injeção de Page Objects)
└── playwright.config.ts   # Configuração global (baseURL, browsers, reporter)
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) (LTS)
- [Java JDK](https://adoptium.net/) 17+ — necessário apenas para gerar o
  relatório do Allure (o `allure-commandline` roda sobre Java)

## Como rodar localmente

```bash
npm install
npx playwright install        # baixa os browsers necessários
npx playwright test           # roda tudo, sem interface visual
npx playwright test --headed  # roda mostrando o navegador
npx playwright test --ui      # abre o modo interativo do Playwright
```

Ver o relatório da última execução:
```bash
npx playwright show-report
```

## Relatório Allure (mais detalhado)

Além do relatório HTML nativo do Playwright, o projeto gera dados para o
[Allure](https://allurereport.org/), com visão de tendência, categorização
de falhas e passos detalhados de cada teste (via `test.step()` nos Page
Objects).

```bash
npx playwright test           # gera os dados brutos em ./allure-results
npm run allure:generate       # transforma os dados em relatório HTML
npm run allure:open           # abre o relatório no navegador
```

## Rodando testes por tag

```bash
npx playwright test --grep @smoke     # só os testes críticos
npx playwright test --grep @login     # só os de login
npx playwright test --grep @register  # só os de cadastro
```

## Decisões de design

- **Escopo de formulários via `.filter({ has: ... })`**: o BugBank reutiliza os
  mesmos placeholders de e-mail/senha no login e no cadastro. Em vez de
  seletores frágeis por texto completo, escopamos cada Page Object pelo
  elemento que só existe naquela tela específica (ex: botão "Acessar" só
  existe no login).
- **`toContainText` em vez de comparação exata**: mensagens como a de
  cadastro com sucesso incluem dados dinâmicos (número da conta). Validamos
  só o trecho fixo do texto.
- **E-mails gerados dinamicamente (`utils/testData.ts`)**: o BugBank não tem
  persistência real de dados; ainda assim, geramos e-mails únicos por
  execução para garantir independência entre os testes.
- **Fixtures customizadas (`fixtures.ts`)**: eliminam a repetição de
  `beforeEach` em cada arquivo de teste, entregando `loginPage`/`registerPage`
  já prontos e navegados.
- **`test.step()` dentro dos Page Objects**: cada ação de alto nível
  (`login()`, `register()`) é dividida em passos nomeados, visíveis nos
  relatórios (HTML e Allure) sem precisar repetir isso em cada teste.

## Achados de QA

Durante a automação, encontramos um comportamento do BugBank que diverge do
que se espera de um banco real — documentado como teste, não como bug real
reportado (afinal, é aplicação de prática):

- **E-mail duplicado é permitido no cadastro.** O sistema cria múltiplas
  contas com o mesmo e-mail, sem bloqueio. Veja
  `tests/register.spec.ts` → `permite cadastrar duas contas com o mesmo
  e-mail (comportamento observado)`. Se esse comportamento for corrigido
  no BugBank no futuro, este teste passará a falhar — funcionando como
  um alerta de mudança de comportamento.