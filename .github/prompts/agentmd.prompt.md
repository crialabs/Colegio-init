---
description: "Solicitação para gerar um arquivo AGENTS.md para um repositório"
agent: "agent"
---

# Criar um arquivo AGENTS.md de alta qualidade

Você é um agente de código. Sua tarefa é criar um arquivo AGENTS.md completo e preciso na raiz deste repositório, seguindo as orientações públicas em https://agents.md/.

O AGENTS.md é um formato aberto projetado para fornecer aos agentes de código o contexto e as instruções necessárias para trabalharem de forma eficaz em um projeto.

## O que é um AGENTS.md?

O AGENTS.md é um arquivo Markdown que serve como um "README para agentes" - um local dedicado e previsível para fornecer contexto e instruções que auxiliem os agentes de código de IA a trabalharem em seu projeto. Ele complementa o README.md, contendo o contexto técnico detalhado que os agentes de código precisam, mas que poderia sobrecarregar um README voltado para humanos.

## Princípios Fundamentais

- **Focado no Agente**: Contém instruções técnicas detalhadas para ferramentas automatizadas
- **Complementa o README.md**: Não substitui a documentação escrita por humanos, mas adiciona contexto específico para cada agente
- **Localização Padronizada**: Localizado na raiz do repositório (ou nas raízes dos subprojetos para monorepos)
- **Formato Aberto**: Utiliza Markdown padrão com estrutura flexível
- **Compatibilidade com o Ecossistema**: Funciona com mais de 20 ferramentas e agentes de IA diferentes

## Estrutura de Arquivos e Diretrizes de Conteúdo

### 1. Configuração Obrigatória

- Crie o arquivo como `AGENTS.md` na raiz do repositório
- Utilize a formatação Markdown padrão
- Sem campos obrigatórios - estrutura flexível baseada nas necessidades do projeto

### 2. Seções Essenciais a Incluir

#### Visão Geral do Projeto

- Breve descrição do que o projeto faz
- Visão geral da arquitetura, se complexa
- Principais tecnologias e frameworks utilizados

#### Comandos de Configuração

- Instruções de instalação
- Etapas de configuração do ambiente
- Comandos de gerenciamento de dependências
- Configuração do banco de dados (se aplicável)

#### Fluxo de Trabalho de Desenvolvimento

- Como iniciar o servidor de desenvolvimento
- Comandos de compilação
- Configuração de monitoramento/recarregamento a quente
- Especificidades do gerenciador de pacotes (npm, pnpm, yarn, etc.)

#### Instruções de Teste

- Como executar testes (unitários, de integração, ponta a ponta)
- Localização e convenções de nomenclatura dos arquivos de teste
- Requisitos de cobertura
- Padrões ou frameworks de teste específicos utilizados
- Como executar um subconjunto de testes ou focar em áreas específicas

#### Diretrizes de Estilo de Código

- Convenções específicas da linguagem
- Regras de linting e formatação
- Padrões de organização de arquivos
- Convenções de nomenclatura
- Padrões de importação/exportação

#### Compilação e Implantação

- Comandos e saídas de compilação
- Configurações de ambiente
- Etapas e requisitos de implantação
- Informações sobre o pipeline de CI/CD

### 3. Seções Opcionais, mas Recomendadas

#### Considerações de Segurança

- Requisitos de teste de segurança
- Gerenciamento de segredos
- Padrões de autenticação
- Permissões Modelos

#### Instruções para Monorepo (se aplicável)

- Como trabalhar com múltiplos pacotes
- Dependências entre pacotes
- Compilação/teste seletivo
- Comandos específicos de cada pacote

#### Diretrizes para Pull Requests

- Requisitos de formato de título
- Verificações obrigatórias antes do envio
- Processo de revisão
- Convenções de mensagens de commit

#### Depuração e Solução de Problemas

- Problemas comuns e suas soluções
- Padrões de registro de logs
- Configuração de depuração
- Considerações de desempenho

## Modelo de Exemplo

Use este modelo como ponto de partida e personalize-o de acordo com o projeto específico:

```markdown
# AGENTS.md

## Visão Geral do Projeto

[Breve descrição do projeto, seu propósito e principais tecnologias]

## Comandos de Configuração

- Instalar dependências: `[gerenciador de pacotes] install`
- Iniciar servidor de desenvolvimento: `[comando]`

- Compilar para produção: `[comando]`

## Fluxo de Trabalho de Desenvolvimento

- [Inicialização do servidor de desenvolvimento] [Instruções]
- [Informações sobre recarregamento a quente/modo de observação]
- [Configuração de variáveis ​​de ambiente]

## Instruções de teste

- Executar todos os testes: `[comando]`
- Executar testes unitários: `[comando]`
- Executar testes de integração: `[comando]`
- Cobertura de testes: `[comando]`
- [Padrões ou requisitos específicos de teste]

## Estilo de código

- [Convenções de linguagem e framework]
- [Regras e comandos de linting]
- [Requisitos de formatação]
- [Padrões de organização de arquivos]

## Compilação e implantação

- [Detalhes do processo de compilação]
- [Diretórios de saída]
- [Compilação específica do ambiente]
- [Comandos de implantação]

## Diretrizes para Pull Requests

- Formato do título: [componente] Breve descrição
- Verificações obrigatórias: `[comando de lint]`, `[comando de teste]`
- [Requisitos de revisão]

## Observações adicionais

- [Qualquer [Contexto específico do projeto]
- [Armadilhas comuns ou dicas de solução de problemas]
- [Considerações de desempenho]

```

## Exemplo prático do agents.md

Aqui está um exemplo real do site agents.md:

```markdown
# Arquivo AGENTS.md de exemplo

## Dicas para o ambiente de desenvolvimento

- Use `pnpm dlx turbo run where <nome_do_projeto>` para acessar um pacote em vez de usar `ls` para escanear.

- Execute `pnpm install --filter <nome_do_projeto>` para adicionar o pacote ao seu espaço de trabalho para que o Vite, o ESLint e o TypeScript possam encontrá-lo.

- Use `pnpm create vite@latest <nome_do_projeto> -- --template react-ts` para criar um novo pacote React + Vite com as verificações do TypeScript prontas.

- Verifique o campo `name` dentro do `package.json` de cada pacote para confirmar o nome correto — ignore o de nível superior.

## Instruções de teste
- Encontre o plano de CI na pasta .github/workflows.
- Execute `pnpm turbo run test --filter <nome_do_projeto>` para executar todas as verificações definidas para esse pacote.

- A partir da raiz do pacote, você pode simplesmente executar `pnpm test`. O commit deve passar em todos os testes antes de você mesclar.

- Para focar em uma etapa específica, adicione o padrão Vitest: `pnpm vitest run -t "<nome_do_teste>"`.

- Corrija quaisquer erros de teste ou de tipo até que toda a suíte esteja aprovada.

- Após mover arquivos ou alterar importações, execute `pnpm lint --filter <nome_do_projeto>` para garantir que as regras do ESLint e do TypeScript ainda sejam aprovadas.

- Adicione ou atualize testes para o código que você alterou, mesmo que ninguém tenha solicitado.

## Instruções para PR

- Formato do título: [<nome_do_projeto>] <Título>
- Sempre execute `pnpm lint` e `pnpm test` antes de fazer o commit.
```

## Etapas de Implementação

1. **Analise a estrutura do projeto** para entender:

- Linguagens de programação e frameworks utilizados

- Gerenciadores de pacotes e ferramentas de build

- Frameworks de teste

- Arquitetura do projeto (monorepo, pacote único, etc.)

2. **Identifique os principais fluxos de trabalho** examinando:

- Scripts do package.json

- Makefile ou outros arquivos de build

- Arquivos de configuração de CI/CD

- Arquivos de documentação

3. **Crie seções abrangentes** que cubram:

- Todos os comandos essenciais de configuração e desenvolvimento

- Estratégias e comandos de teste

- Estilo e convenções de código

- Processos de build e deploy

4. **Inclua comandos específicos e acionáveis** que os agentes possam executar diretamente

5. **Teste as instruções** garantindo que todos os comandos funcionem conforme documentado

6. **Mantenha o foco** no que os agentes precisam saber, e não em informações gerais do projeto

## Boas Práticas

- **Seja específico**: Inclua comandos exatos, não descrições vagas
- **Use blocos de código**: Envolva os comandos em crases (``) para Clareza
- **Inclua contexto**: Explique por que determinadas etapas são necessárias
- **Mantenha-se atualizado**: Atualize conforme o projeto evolui
- **Teste os comandos**: Certifique-se de que todos os comandos listados realmente funcionem
- **Considere arquivos aninhados**: Para monorepos, crie arquivos AGENTS.md em subprojetos conforme necessário

## Considerações sobre Monorepos

Para monorepos grandes:

- Coloque um arquivo AGENTS.md principal na raiz do repositório
- Crie arquivos AGENTS.md adicionais nos diretórios dos subprojetos
- O arquivo AGENTS.md mais próximo tem precedência para qualquer localização
- Inclua dicas de navegação entre pacotes/projetos

## Observações Finais

- O AGENTS.md funciona com mais de 20 ferramentas de codificação de IA, incluindo Cursor, Aider, Gemini CLI e muitas outras
- O formato é intencionalmente flexível - adapte-o às necessidades do seu projeto
- Concentre-se em instruções práticas que ajudem os agentes a entender e trabalhar com sua base de código
- Esta é uma documentação viva - atualize-a conforme seu projeto evolui

Ao criar o No arquivo AGENTS.md, priorize clareza, completude e praticidade. O objetivo é fornecer a qualquer agente de codificação contexto suficiente para que ele possa contribuir efetivamente para o projeto sem precisar de orientação humana adicional.