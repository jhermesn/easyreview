---
source: cee03970f7f2
title: Métricas de negócios e de aplicação
facts:
  business-health: A saúde de negócios e de interação do usuário para uma aplicação de IA generativa acompanha o engajamento dos usuários (usuários ativos, uso recorrente, taxas de conclusão de tarefas), a satisfação do cliente (como o Net Promoter Score) e o impacto nos negócios (produtividade, redução de custos, crescimento de receita).
  agent-kpis: Os KPIs de agentes incluem métricas operacionais (taxa de conclusão de tarefas, tempo de resolução, taxa de erro e escalonamento), de qualidade (precisão de decisão, taxa de alucinação, satisfação do usuário), de eficiência (tokens, chamadas de ferramentas e custo por tarefa) e de negócios (alcance de resultados, conformidade com SLA).
  infra-not-enough: Métricas de infraestrutura, como CPU e contagem de invocações, mostram se um agente está em execução, não se ele alcança resultados de negócios.
  feedback: Coletar e monitorar o feedback dos usuários sobre as saídas geradas ajuda a identificar vieses e áreas em que o modelo precisa de ajustes.
cards:
  fm-evaluation-009:
    q: Um assistente de IA de atendimento ao cliente entra em produção. Quais métricas mostram se ele gera valor de negócios?
    a: Taxa de conclusão de tarefas, satisfação do cliente (como NPS), custo por interação e impacto nos negócios, como redução de custos.
  fm-evaluation-010:
    q: Os painéis de um agente de IA mostram CPU baixa e nenhum erro, mas os clientes reclamam. O que está faltando?
    a: KPIs de resultados, como taxa de conclusão de tarefas e satisfação do usuário. Métricas de infraestrutura mostram apenas que o agente está em execução.
  fm-evaluation-011:
    q: Quais métricas de eficiência mostram se um agente de IA é econômico?
    a: Tokens por tarefa, invocações de ferramentas por tarefa e custo por tarefa.
  fm-evaluation-012:
    q: Uma empresa de e-commerce adiciona um assistente de compras com IA generativa. Qual métrica de negócios mostra que ele aumenta as vendas?
    a: Métricas de impacto nos negócios, como crescimento de receita, acompanhadas em comparação com uma linha de base anterior ao lançamento do assistente.
---
Um modelo pode ter boas pontuações e ainda falhar para os negócios. A IA generativa em produção é avaliada pelo que usuários e empresa obtêm dela: tarefas concluídas, satisfação, custo e receita.

### Como funciona

| Grupo de KPI | Exemplos |
|---|---|
| Engajamento | Usuários ativos, uso recorrente, conclusão de tarefas |
| Satisfação | Net Promoter Score, feedback do usuário |
| Eficiência | Tokens, chamadas de ferramentas e custo por tarefa ou interação |
| Impacto nos negócios | Produtividade, redução de custos, crescimento de receita |

1. Defina os KPIs de negócios durante o escopo, junto das métricas técnicas.
2. Acompanhe-os em produção com o feedback dos usuários.
3. Revise-os conforme os objetivos de negócios mudam.

### Dicas para a prova

- Se a questão mencionar comprovar valor de negócios ou ROI, pense em KPIs de negócios como crescimento de receita, redução de custos ou taxa de conclusão de tarefas.
- Se a questão perguntar se o agente é econômico, pense em custo por tarefa e tokens por tarefa.
- Se a questão mencionar percepção do usuário, pense em pontuações de satisfação e feedback.

### Para lembrar

- Métricas de infraestrutura mostram disponibilidade, não valor.
- Taxa de conclusão de tarefas, satisfação do usuário e custo por interação alinham apps de IA aos objetivos de negócios.

> **Pegadinha:** A precisão do modelo é uma métrica técnica. Uma questão sobre objetivos de negócios pede uma métrica de negócios, como taxa de conclusão de tarefas ou custo por interação.
