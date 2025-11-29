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