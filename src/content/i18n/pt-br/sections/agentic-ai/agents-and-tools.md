---
source: 27ad2d1892c1
title: Agentes, ferramentas e MCP
facts:
  agent: Um agente de IA é um sistema de software autônomo que usa um LLM como mecanismo de raciocínio para perceber o contexto, planejar ações, executar tarefas e se adaptar rumo a um objetivo definido, tomando ações em várias etapas e invocando ferramentas externas.
  tool: Uma ferramenta é uma função ou API que um agente pode invocar para interagir com sistemas externos, como busca na web, consultas a banco de dados, execução de código ou chamadas de API.
  workflow: Um fluxo de trabalho é uma sequência estruturada de ações do agente, chamadas de ferramentas e pontos de decisão, implementado por exemplo como uma máquina de estados do AWS Step Functions, um loop de raciocínio do agente ou ambos.
  how-much: Tarefas que um modelo conclui em uma única solicitação, como resumo ou classificação, exigem apenas uma chamada direta ao modelo; tarefas que exigem raciocínio, uso de ferramentas ou várias etapas pedem um agente; fluxos de trabalho complexos podem usar múltiplos agentes especializados.
  mcp: O Model Context Protocol (MCP) é um protocolo aberto, introduzido pela Anthropic, que conecta aplicações LLM a fontes de dados e ferramentas externas por meio de uma interface padrão única, em vez de uma integração personalizada por sistema.
  mcp-primitives: "O MCP expõe três tipos de capacidade: resources (dados e conteúdo como arquivos, bancos de dados e APIs), tools (ações como criar tickets ou executar consultas) e prompts (modelos de prompt reutilizáveis)."
  hitl: O human-in-the-loop traz o julgamento humano para fluxos de trabalho de agentes em pontos de decisão definidos, desde apenas notificação até aprovação obrigatória antes de o agente prosseguir.
  use-cases: Os casos de uso de IA agêntica incluem apoio a pesquisa e desenvolvimento, transformação de código, automação de resposta a incidentes e automação de atendimento ao cliente.
  least-privilege: Um agente deve ter apenas as permissões necessárias para sua função, aplicadas em um gateway fora do modelo, para que o raciocínio do modelo não possa ampliar seu alcance.
  autonomy: Um agente de IA escolhe a próxima ação rumo a um objetivo definido por pessoas e a executa sem supervisão humana contínua.
  exact-math: Uma ferramenta de código, como o AgentCore Code Interpreter, fornece aos agentes cálculos precisos difíceis de obter apenas com o raciocínio do modelo.
cards:
  agentic-ai-001:
    q: O que diferencia um agente de IA de uma única chamada a um modelo de base?
    a: Um agente planeja ações em várias etapas rumo a um objetivo, chama ferramentas (APIs, bancos de dados, código) e mantém estado, em vez de responder a um único prompt uma só vez.
  agentic-ai-002:
    q: Um assistente de IA precisa pesquisar arquivos, consultar um banco de dados e abrir tickets em outros sistemas. O que fornece uma forma padrão de conectá-lo a todos eles?
    a: O Model Context Protocol (MCP), um padrão aberto para conectar agentes a ferramentas e fontes de dados.
  agentic-ai-003:
    q: Cite os três tipos de capacidade que um servidor MCP pode expor.
    a: Resources (dados), tools (ações) e prompts (modelos reutilizáveis).
  agentic-ai-004:
    q: Um processo sempre executa as mesmas etapas em uma ordem fixa, com uma chamada ao modelo dentro de duas etapas. Ele precisa de um agente autônomo?
    a: Não. Um fluxo de trabalho predefinido (por exemplo, AWS Step Functions) com chamadas ao modelo dentro das etapas é mais simples e previsível.
  agentic-ai-005:
    q: Um agente pode emitir reembolsos. Como manter uma pessoa no controle de reembolsos altos?
    a: Adicione uma etapa de aprovação human-in-the-loop, para que o agente não possa prosseguir além desse ponto de decisão sem aprovação humana explícita.
  agentic-ai-006:
    q: Cite três bons usos para IA agêntica.
    a: "Quaisquer três entre: automação de atendimento ao cliente, automação de resposta a incidentes, transformação de código, apoio à pesquisa e automação de fluxos de trabalho em várias etapas."
  agentic-ai-007:
    q: Uma empresa quer classificar e-mails de suporte por tópico. Ela precisa de um agente de IA?
    a: Não. Uma única chamada ao modelo (ou um classificador) resolve; agentes são indicados para tarefas que exigem raciocínio, ferramentas e várias etapas.
  agentic-ai-013:
    q: O prompt de um agente diz "nunca altere registros de clientes", mas sua conta tem permissão para fazer isso. Esse limite é confiável?
    a: Não. Um prompt não é um controle de acesso. Remova a permissão para que o limite seja mantido independentemente do que o modelo decidir.
  agentic-ai-014:
    q: Um assistente usa um modelo de base e responde a perguntas com base em documentos da empresa em linguagem natural. Ele é um agente?
    a: Não por esses motivos. Um agente escolhe e executa ações rumo a um objetivo. Um assistente que apenas responde não faz isso.
  agentic-ai-015:
    q: Uma empresa precisa de um sistema que leia uma solicitação de devolução, verifique a política, emita o reembolso e informe o cliente. Um modelo preditivo é suficiente?
    a: Não. Um modelo preditivo gera uma pontuação para que outra pessoa ou sistema atue sobre ela. Um processo executado em várias etapas e sistemas precisa de um agente ou de um fluxo de trabalho.
  agentic-ai-126:
    q: Um agente de IA precisa informar totais exatos a partir de muitos números, e o modelo às vezes erra os valores. O que deve ser adicionado?
    a: |-
      Uma **ferramenta de código ou calculadora**, como o AgentCore Code Interpreter.
      Um prompt mais longo não torna a aritmética exata.
---
Um agente é um modelo de base com um objetivo, ferramentas e memória, executando em loop: pensar, agir, observar, repetir. O Model Context Protocol (MCP) padroniza como os agentes acessam ferramentas e dados.

### Como funciona

1. O agente recebe um objetivo e seu contexto (instruções, memória, ferramentas disponíveis).
2. O modelo planeja a próxima etapa e decide se deve chamar uma ferramenta.
3. A ferramenta é executada (busca, banco de dados, API, código) e retorna um resultado.
4. O agente repete até atingir o objetivo ou precisar de aprovação humana.

| Necessidade | Solução |
|---|---|
| Ver números atuais | Painel |
| Pontuação ou previsão para uso humano | Modelo preditivo |
| Respostas a perguntas | Assistente |
| Tarefa única (resumir, classificar) | Chamada direta ao modelo |
| Etapas fixas em uma ordem conhecida | Fluxo de trabalho com chamadas ao modelo dentro das etapas |
| Raciocínio e ferramentas em várias etapas | Agente único |
| Trabalho complexo entre especialidades | Múltiplos agentes |

### Dicas para a prova

- Se a questão mencionar conectar um agente a várias ferramentas e fontes de dados de forma padrão, pense em MCP.
- Se a questão mencionar que o sistema decide suas próprias etapas e chama ferramentas, pense em agente de IA.
- Se a questão mencionar contagens ou aritmética exata, pense em uma ferramenta de código, pois o raciocínio sozinho não é confiável para isso.
- Se a questão mencionar limitar o que um agente pode fazer, pense em permissões fora do modelo, pois instruções em um prompt podem ser ignoradas.
- Se a questão mencionar que as etapas são fixas e conhecidas, pense em um fluxo de trabalho predefinido.
- Se a questão mencionar que uma pessoa deve aprovar ações arriscadas, pense em human-in-the-loop.

### Para lembrar

- MCP: padrão aberto; resources, tools, prompts.
- Use o design menos agêntico que resolva a tarefa.

> **Pegadinha:** Mais autonomia nem sempre é melhor. Agentes são menos previsíveis do que fluxos de trabalho; use-os quando raciocínio e escolha de ferramentas forem necessários.
