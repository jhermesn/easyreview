---
source: 113a0d0c954b
title: AWS Budgets
facts:
  purpose: O AWS Budgets acompanha e toma ações sobre custos e uso da AWS, além de poder monitorar a utilização e a cobertura de Reserved Instances e Savings Plans.
  actual-forecast: Um orçamento de custos pode alertar sobre gastos reais (após ocorrerem) e sobre gastos previstos (antes de ocorrerem).
  usage-budget: Um orçamento de uso com notificações de previsão ajuda a manter o consumo dentro dos limites de um serviço.
  custom-period: Os orçamentos podem usar um período personalizado alinhado a um ano fiscal, duração de projeto ou período de concessão.
  notifications: O AWS Budgets envia seus alertas por e-mail ou para tópicos do Amazon SNS.
  cad-what: O AWS Cost Anomaly Detection usa machine learning para detectar e alertar sobre padrões de gastos incomuns, considerando sazonalidade e crescimento natural para reduzir falsos positivos.
  budget-filter-tags: O AWS Budgets pode filtrar um orçamento usando tags de alocação de custos.
  budget-filter-dimensions: O AWS Budgets oferece suporte a filtros como serviço e Região para um orçamento.
  budget-percent: As notificações do AWS Budgets podem usar uma porcentagem do valor orçado como limite de alerta.
  ai-budget-block: Um orçamento de custos de IA pode bloquear novas solicitações do Amazon Bedrock ao atingir 100% do seu limite; o bloqueio exige um orçamento no nível da conta criado na conta de gerenciamento do AWS Organizations e usa políticas de controle de serviços.
cards:
  billing-and-cost-management-001:
    q: Uma empresa quer receber um e-mail antes que seu gasto mensal na AWS ultrapasse 1.000 USD. Qual serviço da AWS faz isso?
    a: AWS Budgets, com um alerta sobre gastos previstos, que é disparado antes de o custo ocorrer.
  billing-and-cost-management-004:
    q: O AWS Budgets só informa os custos depois que eles acontecem?
    a: Não. Ele pode alertar sobre gastos previstos antes de ocorrerem, além de gastos reais.
  billing-and-cost-management-048:
    q: Como o AWS Budgets pode avisar uma equipe que os gastos ultrapassaram um limite de orçamento?
    a: Ele envia um alerta por e-mail ou para um tópico do Amazon SNS.
  billing-and-cost-management-036:
    q: Limites fixos de gastos com alertas versus padrões inesperados de gastos. Qual recurso da AWS atende a cada caso?
    a: "- Limites fixos: **AWS Budgets**.\\n- Padrões inesperados: **AWS Cost Anomaly Detection**."
  billing-and-cost-management-063:
    q: Como o AWS Budgets pode alertar uma equipe sobre custos previstos de um projeto com tag?
    a: Filtre um orçamento de custos pela tag de alocação de custos e configure uma notificação de previsão no limite desejado.
---
O AWS Budgets acompanha os custos em relação a uma meta de gastos e pode alertar sobre gastos reais ou previstos.

### Como funciona

1. Crie um orçamento de custos com uma meta de gastos e um período.
2. Adicione um limite para gastos reais ou previstos.
3. Envie o alerta por e-mail ou para um tópico do Amazon SNS.

### Dicas para a prova

- Se a questão mencionar alertar sobre custos previstos de um projeto com tag, pense em um orçamento de custos do AWS Budgets filtrado, pois uma tag de alocação de custos pode delimitar o orçamento.

- Se a questão mencionar alertar antes que os gastos ultrapassem um limite, pense em AWS Budgets com alerta de previsão, pois ele pode alertar antes de o custo ocorrer.
- Se a questão mencionar alertar sobre gastos já incorridos, pense em alerta de gastos reais, pois ele acompanha os custos depois que ocorrem.

### Para lembrar

- Alerta sobre gastos reais e previstos.
- Orçamentos de custos de IA (dezembro de 2026) também podem bloquear novas solicitações do Amazon Bedrock ao atingir o limite, a partir de uma conta de gerenciamento da organização.

> **Pegadinha:** Um alerta de previsão trata de gastos esperados, enquanto um alerta de gastos reais acompanha os custos depois que ocorrem.
