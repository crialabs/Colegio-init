# AGENTS.md

## Visão Geral do Projeto

Este repositório é um monorepo para um starter kit SaaS moderno, voltado para aplicações web, com arquitetura modular baseada em pacotes. Utiliza Next.js, TypeScript, pnpm, TurboRepo, Supabase, Shadcn UI e integrações modernas para autenticação, internacionalização e design system. O objetivo é fornecer uma base escalável, pronta para produção, com fluxos de autenticação, gerenciamento de contas, internacionalização e UI consistente.

Principais tecnologias:
- Next.js
- TypeScript
- pnpm (gerenciador de pacotes)
- TurboRepo (monorepo)
- Supabase (backend e autenticação)
- Shadcn UI (componentes de UI)
- Vitest/Playwright (testes)

## Comandos de Configuração

- Instalar dependências: `pnpm install`
- Instalar dependências de um pacote específico: `pnpm install --filter <nome_do_pacote>`
- Inicializar banco Supabase local: consulte `apps/web/supabase/config.toml` e scripts em `apps/web/supabase/`
- Configurar variáveis de ambiente: copie `.env.example` para `.env` e ajuste conforme necessário

## Fluxo de Trabalho de Desenvolvimento

- Iniciar servidor de desenvolvimento web: `pnpm dev --filter web`
- Iniciar todos apps: `pnpm dev`
- Compilar para produção: `pnpm build`
- Compilar pacote específico: `pnpm build --filter <nome_do_pacote>`
- Hot reload: já habilitado via Next.js/TurboRepo
- Gerenciar dependências: `pnpm add <pacote> --filter <nome_do_pacote>`

## Instruções de Teste

- Executar todos os testes: `pnpm test`
- Executar testes de um pacote: `pnpm test --filter <nome_do_pacote>`
- Testes E2E (Playwright): `pnpm test --filter e2e`
- Testes unitários (Vitest): `pnpm test --filter <nome_do_pacote>`
- Cobertura: `pnpm vitest run --coverage`
- Focar em um teste: `pnpm vitest run -t "<nome_do_teste>"`
- CI: planos em `.github/workflows/`

## Estilo de Código

- Linguagem principal: TypeScript
- Framework principal: Next.js
- Lint: `pnpm lint` ou `pnpm lint --filter <nome_do_pacote>`
- Formatação: `pnpm prettier --write .`
- Organização: cada pacote em `packages/` segue padrão src/, config, etc.
- Convenção de nomes: kebab-case para pacotes, PascalCase para componentes React
- Imports: use caminhos relativos ou aliases definidos em `tsconfig.json`

## Compilação e Implantação

- Build global: `pnpm build`
- Build de pacote: `pnpm build --filter <nome_do_pacote>`
- Saída: diretórios `.next/`, `dist/` conforme pacote
- Variáveis de ambiente: configure `.env` conforme ambiente
- Deploy: Next.js suporta Vercel, Netlify, ou Docker
- CI/CD: pipelines em `.github/workflows/`

## Considerações de Segurança

- Nunca commit secrets em `.env` ou arquivos sensíveis
- Autenticação via Supabase: configure permissões em `apps/web/supabase/`
- Testes de segurança: recomenda-se rodar `pnpm audit` regularmente

## Instruções para Monorepo

- Para trabalhar em um pacote: `pnpm dev --filter <nome_do_pacote>`
- Para adicionar dependência: `pnpm add <pacote> --filter <nome_do_pacote>`
- Para rodar testes/lint/build seletivo: use `--filter <nome_do_pacote>`
- Navegação: confira o campo `name` em cada `package.json` para o nome correto

## Diretrizes para Pull Requests

- Formato do título: `[<nome_do_pacote>] Breve descrição`
- Sempre execute `pnpm lint` e `pnpm test` antes de commitar
- Commits devem ser claros e descritivos
- Revisão obrigatória para mudanças em pacotes core

## Depuração e Solução de Problemas

- Logs: Next.js e Supabase geram logs no console
- Problemas comuns: conflitos de dependências (use `pnpm install --filter <nome_do_pacote>`), erros de tipagem (rode `pnpm lint`)
- Para debugging: use ferramentas do Next.js e VS Code
- Performance: monitore bundle com `pnpm analyze`

## Observações Adicionais

- Atualize este arquivo conforme o projeto evolui
- Para grandes mudanças, crie AGENTS.md em subprojetos
- Consulte README.md para visão geral voltada para humanos
