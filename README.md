# Epistaron

Interface de uma plataforma educacional de matemática, em português, com identidade em branco, preto e azul.

O fluxo é direto: **módulos → explicações, fórmulas, exercícios e materiais de apoio**.

## Requisitos

- Node.js 24 ou superior. O arquivo `.nvmrc` e a integração contínua usam Node.js 24.
- npm.

## Desenvolvimento

```bash
npm ci
npm run dev
```

Abra o endereço informado pelo Vite, normalmente `http://localhost:5173`.

## Verificações antes do commit

```bash
npm run check
npx playwright install chromium
npm test
```

`check` executa lint, verificação de formatação e compilação com checagem de tipos. O navegador de testes precisa ser instalado apenas na primeira execução, ou após uma atualização do Playwright.

Para usar o Chrome já instalado no sistema, no Linux ou macOS:

```bash
PLAYWRIGHT_CHANNEL=chrome npm test
```

Os testes utilizam a porta `4173`, separada do servidor de desenvolvimento. A integração contínua executa as mesmas verificações em pushes e pull requests.

| Comando                | Finalidade                                                       |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Iniciar o ambiente de desenvolvimento                            |
| `npm run lint`         | Analisar React e TypeScript com ESLint                           |
| `npm run typecheck`    | Verificar tipos sem gerar arquivos                               |
| `npm run format`       | Formatar os arquivos do projeto                                  |
| `npm run format:check` | Conferir a formatação sem alterar arquivos                       |
| `npm run build`        | Verificar tipos e gerar a versão de produção em `dist/`          |
| `npm run preview`      | Servir a versão de produção para conferência local               |
| `npm test`             | Executar os testes de navegação, responsividade e acessibilidade |

## Escopo atual

- Lista de nove módulos, dos fundamentos ao ensino médio.
- Filtros por etapa, mantendo o título e a lista na mesma posição.
- Categorias expansíveis com os assuntos planejados para cada módulo.
- URLs com hash, acesso direto e suporte a voltar e avançar no navegador.
- Layout responsivo, navegação por teclado e rolagem funcional com a barra oculta.

Os conteúdos marcados como “Em preparação” representam a organização prevista. As aulas, fórmulas e exercícios completos ainda não estão publicados. Não há autenticação, backend ou persistência de progresso nesta etapa.

As fontes Inter e JetBrains Mono são carregadas pelo Google Fonts, com alternativas locais. Não há APIs pagas.

## Organização

```text
src/
  components/
    ModuleList.tsx      Lista e filtros de módulos
    ModuleContent.tsx   Cabeçalho e categorias de conteúdo
  lib/
    modules.ts          Dados e tipos dos módulos
    useHashRoute.ts     Navegação por URL com hash
  App.tsx               Composição das páginas e tratamento de rotas
  main.tsx              Inicialização do React
  styles.css            Identidade visual e regras responsivas
tests/
  home.spec.ts          Testes no navegador
```

A implementação usa React, TypeScript, Vite, Tailwind CSS e Lucide React. Dependências, arquivos de produção, relatórios de testes e configurações locais ficam fora do versionamento pelo `.gitignore`.
