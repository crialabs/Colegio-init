---
description: 'Prompt and workflow for generating conventional commit messages using a structured XML format. Guides users to create standardized, descriptive commit messages in line with the Conventional Commits specification, including instructions, examples, and validation.'
tools: ['runCommands/runInTerminal', 'runCommands/getTerminalOutput']
---
### Instruções

```xml

<description>Este arquivo contém um modelo de prompt para gerar mensagens de commit convencionais. Ele fornece instruções, exemplos e diretrizes de formatação para ajudar os usuários a escrever mensagens de commit padronizadas e descritivas, de acordo com a especificação Conventional Commits.</description>

<note>
```

### Fluxo de Trabalho

**Siga estes passos:**

1. Execute `git status` para revisar os arquivos alterados.

2. Execute `git diff` ou `git diff --cached` para inspecionar as alterações.

3. Adicione suas alterações ao staging com `git add <arquivo>`.

4. Construa sua mensagem de commit usando a seguinte estrutura XML.
5. Após gerar sua mensagem de commit, o Copilot executará automaticamente o seguinte comando em seu terminal integrado (nenhuma confirmação é necessária):

```bash
git commit -m "type(scope): description"
```

6. Basta executar este comando e o Copilot cuidará do commit para você no terminal.

### Estrutura da Mensagem de Commit

```xml
<commit-message>

<type>feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert</type>

<scope>()</scope>

<description>Um breve resumo da alteração</description>

<body>(opcional: explicação mais detalhada)</body>

<footer>(opcional: por exemplo, ALTERAÇÃO QUE QUEBRA A COMPATIBILIDADE: detalhes ou referências a problemas)</footer>
</commit-message>
```

### Exemplos

```xml
<examples>

<example>feat(parser): adicionar capacidade de analisar arrays</example>

<example>fix(ui): corrigir alinhamento de botões</example>

<example>docs: atualizar o README com instruções de uso</example>

<example>refactor: melhorar o desempenho do processamento de dados</example>
<exemplo>tarefa: atualizar dependências</exemplo>

<exemplo>recurso!: enviar e-mail no registro (ALTERAÇÃO IMPORTANTE: serviço de e-mail necessário)</exemplo>
</exemplos>
```

### Validação

```xml
<validação>

<tipo>Deve ser um dos tipos permitidos. Consulte <referência>https://www.conventionalcommits.org/en/v1.0.0/#specification</referência></tipo>

<escopo>Opcional, mas recomendado para maior clareza.</escopo>

<descrição>Obrigatório. Use o modo imperativo (por exemplo, "adicionar", não "adicionado").</descrição>

<corpo>Opcional. Use para contexto adicional.</body>

<footer>Use para alterações que quebram a compatibilidade ou referências a problemas.</footer>
</validation>
```

### Etapa Final

```xml
<final-step>

<cmd>git commit -m "type(scope): description"</cmd>

<note>Substitua pela sua mensagem. Inclua o corpo e o rodapé, se necessário.</note>
</final-step>
```