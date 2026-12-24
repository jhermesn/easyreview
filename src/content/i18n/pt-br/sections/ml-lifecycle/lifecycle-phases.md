---
source: "2812790289e8"
title: Fases do ciclo de vida de ML
facts:
  phases: "O ciclo de vida de ML do Well-Architected tem seis fases: identificação do objetivo de negócio, formulação do problema de ML, processamento de dados, desenvolvimento do modelo, implantação e monitoramento. As fases retornam em ciclo com feedback em vez de serem executadas apenas uma vez."
  business-goal: A identificação do objetivo de negócio é a fase mais importante; ela começa decidindo se ML é de fato a abordagem certa e se existem dados de treinamento relevantes, suficientes e de alta qualidade.
  not-ml: Alguns problemas de negócio não precisam de ML porque regras de negócio simples funcionam melhor, e outros não têm dados suficientes para que o ML funcione.
  framing: A formulação do problema transforma o problema de negócio em um problema de ML ao decidir o que é observado, o que prever (o rótulo ou alvo) e qual métrica otimizar.
  data-processing: O processamento de dados abrange coleta e preparação de dados; a preparação inclui pré-processamento e engenharia de atributos, com análise exploratória de dados (EDA) para entender os dados e verificar sua qualidade.
  same-steps: As mesmas etapas de processamento de dados aplicadas aos dados de treinamento também devem ser aplicadas às solicitações de inferência.
  feature-engineering: A engenharia de atributos seleciona e transforma variáveis (features) para um modelo, por meio de criação, transformação, extração (redução de dimensionalidade, como PCA) e seleção de atributos.
  development: O desenvolvimento do modelo consiste em construir, treinar, ajustar e avaliar o modelo; a implantação passa a servir previsões (inferência), e o monitoramento acompanha o modelo em produção.
cards:
  ml-lifecycle-001:
    q: "Coloque em ordem as fases do ciclo de vida de ML do Well-Architected: implantação, processamento de dados, identificação do objetivo de negócio, monitoramento, formulação do problema de ML, desenvolvimento do modelo."
    a: Identificação do objetivo de negócio, formulação do problema de ML, processamento de dados, desenvolvimento do modelo, implantação, monitoramento.
  ml-lifecycle-002:
    q: Qual fase do ciclo de vida de ML deve decidir se ML é de fato a abordagem certa?
    a: Identificação do objetivo de negócio, junto com a formulação do problema. Alguns problemas são resolvidos melhor com regras de negócio simples.
  ml-lifecycle-003:
    q: Uma empresa deve sempre produzir exatamente o mesmo resultado a partir de uma fórmula fixa, como um cálculo de imposto. ML é uma boa escolha?
    a: |-
      Não. Regras fornecem uma resposta exata e repetível; ML fornece uma previsão que pode errar.
      Use ML quando padrões precisarem ser aprendidos a partir dos dados.
  ml-lifecycle-004:
    q: Um cientista de dados plota distribuições e verifica valores ausentes antes do treinamento. Qual atividade é essa?
    a: Análise exploratória de dados (EDA), parte da preparação de dados na fase de processamento de dados.
  ml-lifecycle-005:
    q: Uma equipe deriva a "idade do edifício" a partir de uma coluna de data de construção antes de treinar um modelo. Como isso se chama?
    a: Engenharia de atributos (criação de atributos), que constrói variáveis de entrada melhores a partir de dados brutos.
  ml-lifecycle-006:
    q: Um modelo tem boa pontuação nos testes, mas vai mal em produção, e a equipe descobre que os dados de treinamento foram normalizados enquanto as solicitações em produção não são. Qual regra foi violada?
    a: As mesmas etapas de processamento de dados usadas no treinamento também devem ser executadas nas solicitações de inferência.
  ml-lifecycle-007:
    q: Em qual fase do ciclo de vida de ML você escolhe o rótulo a prever e a métrica a otimizar?
    a: Formulação do problema de ML.
---
Um projeto de ML não é uma única execução de treinamento. É um ciclo: definir o objetivo de negócio, formulá-lo como uma previsão, preparar os dados, construir um modelo, implantá-lo e acompanhá-lo, realimentando as fases anteriores com o que você aprende.

### Como funciona

1. **Objetivo de negócio:** defina o problema, o valor e como você vai medi-lo. Pergunte se ML é realmente necessário.
2. **Formulação do problema:** decida o que prever (o alvo) a partir de quais entradas e qual métrica otimizar.
3. **Processamento de dados:** colete os dados, limpe-os, explore-os (EDA) e faça a engenharia de atributos.
4. **Desenvolvimento do modelo:** escolha um algoritmo, treine, ajuste os hiperparâmetros e avalie.
5. **Implantação:** sirva o modelo para que as aplicações obtenham previsões (inferência).
6. **Monitoramento:** acompanhe os dados e a qualidade em produção e retreine quando houver drift.

### Dicas para a prova

- Se a questão mencionar que uma regra fixa fornece a resposta exata, ou que há poucos dados, pense em "ML não é apropriado", pois o lens indica que regras podem superar o ML.
- Se a questão mencionar entender os dados com gráficos e estatísticas resumidas, pense em análise exploratória de dados.
- Se a questão mencionar criar, transformar ou selecionar variáveis de entrada, pense em engenharia de atributos.

### Para lembrar

- Seis fases, em ciclo: objetivo, formulação, dados, desenvolvimento, implantação, monitoramento.
- Processamento de dados = coleta + preparação (pré-processamento e engenharia de atributos).

> **Pegadinha:** O treinamento não é a primeira etapa. A identificação do objetivo de negócio vem primeiro e é a fase mais importante.
