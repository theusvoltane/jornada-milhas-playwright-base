# Jornada Milhas — Testes E2E com Playwright

Projeto de testes end-to-end (E2E) para a aplicação **Jornada Milhas**, desenvolvido com [Playwright](https://playwright.dev/) e TypeScript, seguindo o padrão **Page Object Model (POM)**.

## Tecnologias

- [Playwright](https://playwright.dev/) `^1.60.0`
- TypeScript `~5.0.2`
- Node.js

## Estrutura do projeto

```
e2e/
├── page-objects/
│   ├── PaginaPrincipal.ts   # Page Object da página inicial (busca de passagens)
│   └── PaginaLogin.ts       # Page Object da página de login
├── visitarPaginaInicial.spec.ts
├── fazerLogin.spec.ts
└── jornadaBuscarPassagens.spec.ts
playwright.config.ts
```

## Pré-requisitos

Com a aplicação Angular rodando localmente em `http://localhost:4200`, instale as dependências e os browsers do Playwright:

```bash
npm install
npx playwright install
```

## Como executar os testes

| Comando | Descrição |
|---|---|
| `npm run e2e` | Executa todos os testes em modo headless |
| `npm run e2e-ui` | Abre a interface visual do Playwright |
| `npx playwright test --reporter=html` | Gera relatório HTML ao final |

Os testes rodam em paralelo nos três principais navegadores: **Chromium**, **Firefox** e **WebKit (Safari)**.

---

## Page Objects

O padrão Page Object Model organiza os seletores e ações de cada página em classes reutilizáveis, mantendo os arquivos de spec limpos e focados no comportamento esperado.

Cada Page Object também exporta uma **fixture customizada** (via `base.extend`) que instancia a classe e navega até a página antes de cada teste, eliminando código repetitivo nos specs.

### `PaginaPrincipal`

Representa a página inicial com o formulário de busca de passagens.

**Locators mapeados:**
- Botão "Somente ida"
- Botão de abrir/fechar o modal de passageiros
- Botões de incremento de adultos, crianças e bebês
- Dropdowns de origem e destino
- Campo de data de ida
- Botão de buscar passagens
- Elementos de resultado: tipo de trajeto, origem, destino, data de ida e botão comprar

**Métodos disponíveis:**

| Método | Descrição |
|---|---|
| `visitar()` | Navega para `/` |
| `definirSomenteIda()` | Clica no botão "Somente ida" |
| `abrirModalPassageiros()` | Abre o modal de seleção de passageiros |
| `fecharModalPassageiros()` | Fecha o modal de seleção de passageiros |
| `definirPassageirosAdultos(n)` | Incrementa a quantidade de adultos até `n` |
| `definirPassageirosCriancas(n)` | Incrementa a quantidade de crianças até `n` |
| `definirPassageirosBebes(n)` | Incrementa a quantidade de bebês até `n` |
| `definirOrigemEDestino(origem, destino)` | Preenche os dropdowns de origem e destino |
| `definirDataIda(data)` | Preenche a data de ida com um objeto `Date` |
| `buscarPassagens()` | Clica no botão de busca |
| `estaMostrandoPassagem(tipo, origem, destino, dataIda)` | Valida o resultado exibido após a busca |

---

### `PaginaLogin`

Representa o fluxo de autenticação da aplicação.

**Locators mapeados:**
- Botão "Login" na página inicial
- Input de e-mail
- Input de senha
- Botão "Acessar conta"

**Métodos disponíveis:**

| Método | Descrição |
|---|---|
| `visitar()` | Navega para `/` e clica no botão de login, esperando chegar em `/auth/login` |
| `fazerLogin(email, senha)` | Preenche e-mail e senha e clica em "Acessar conta" |
| `loginComSucesso()` | Verifica que a URL atual é `/home` |
| `mostrarMensagemErro(mensagem)` | Verifica que uma mensagem de erro está visível na tela |

---

## Specs (cenários de teste)

### `visitarPaginaInicial.spec.ts`

Verifica o carregamento básico da aplicação.

- **Deve visitar a página inicial** — navega para `/`, valida que o título da página é `"Jornada Milhas"` e que o elemento com `data-testid="titulo-passagens"` está visível.

---

### `fazerLogin.spec.ts`

Cobre o fluxo de autenticação com credenciais válidas e inválidas.

- **Deve fazer login com sucesso** — realiza login com e-mail e senha válidos e confirma o redirecionamento para `/home`.
- **Deve mostrar mensagem de erro ao tentar fazer login com credenciais inválidas** — tenta login com credenciais inválidas e valida que a mensagem `"Você não está autorizado a acessar este recurso"` aparece na tela.

---

### `jornadaBuscarPassagens.spec.ts`

Cobre o fluxo completo de busca de passagens.

- **Deve buscar por passagem somente de ida** — executa o seguinte fluxo:
  1. Seleciona a opção "Somente ida"
  2. Abre o modal de passageiros e define **2 adultos**, **1 criança** e **1 bebê**
  3. Fecha o modal
  4. Define origem **Minas Gerais** e destino **Rio de Janeiro**
  5. Define a data de ida como a data atual
  6. Clica em buscar
  7. Valida que o resultado exibe o tipo de trajeto, a origem, o destino, a data de ida formatada e o botão de compra

---

## Configuração (`playwright.config.ts`)

| Configuração | Valor |
|---|---|
| `testDir` | `./e2e` |
| `baseURL` | `http://localhost:4200` |
| `fullyParallel` | `true` |
| `reporter` | `html` |
| `trace` | `on-first-retry` |
| `retries` (CI) | `2` |
| `workers` (CI) | `1` |
| Browsers | Chromium, Firefox, WebKit |
