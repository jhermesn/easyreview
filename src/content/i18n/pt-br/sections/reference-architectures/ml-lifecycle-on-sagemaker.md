---
source: 828dc735becd
title: O ciclo de vida de ML no SageMaker AI
facts:
  phases: "O ciclo de vida de ML no Well-Architected tem seis fases: identificação do objetivo de negócio, formulação do problema de ML, processamento de dados, desenvolvimento do modelo, implantação e monitoramento. As fases retornam em ciclo com feedback em vez de executarem apenas uma vez."
  business-goal: A identificação do objetivo de negócio é a fase mais importante; começa decidindo se ML é a abordagem certa e se existem dados de treinamento relevantes e de alta qualidade em quantidade suficiente.
  not-ml: Alguns problemas de negócio não precisam de ML porque regras de negócio simples resolvem melhor, e outros não têm dados suficientes para o ML funcionar.
  data-processing: O processamento de dados abrange coleta e preparação de dados; a preparação inclui pré-processamento e engenharia de features, com análise exploratória de dados (EDA) para entender os dados e verificar sua qualidade.
  same-steps: As mesmas etapas de processamento de dados aplicadas aos dados de treinamento também devem ser aplicadas às solicitações de inferência.
  feature-engineering: A engenharia de features seleciona e transforma variáveis (features) para um modelo, por meio de criação, transformação, extração (redução de dimensionalidade, como PCA) e seleção de features.
  development: O desenvolvimento do modelo consiste em construir, treinar, ajustar e avaliar o modelo; a implantação então serve previsões (inferência), e o monitoramento acompanha o modelo em produção.
  training: O treinamento fornece a um algoritmo os dados de treinamento, uma métrica objetiva para otimizar e hiperparâmetros que controlam o processo de treinamento.
  hyperparameters: Hiperparâmetros são configurações que controlam como um algoritmo aprende, como taxa de aprendizado, número de épocas e camadas ocultas; o ajuste de hiperparâmetros busca os melhores valores.
  holdout: Na avaliação offline, um conjunto de validação final (holdout) que nunca foi usado no treinamento nem na validação mede os erros do modelo final.
  overfitting: Um modelo com overfitting prevê bem os dados de treinamento, mas tem desempenho ruim em dados novos; ele apresenta alta variância. Um modelo com underfitting é impreciso tanto nos dados de treinamento quanto nos de teste; ele apresenta alto viés.
  data-wrangler: O SageMaker Data Wrangler importa, prepara, transforma, cria features e analisa dados para ML; agora está integrado ao SageMaker Canvas, com interface em linguagem natural e visual.
  feature-store: O Amazon SageMaker Feature Store cria, armazena e compartilha features, as entradas transformadas para modelos de ML, para treinamento e inferência entre equipes e contas.
  pipelines: Um pipeline do SageMaker AI é uma série de etapas conectadas em um grafo acíclico direcionado (DAG), criado com uma interface de arrastar e soltar ou com o Pipelines SDK, que automatiza fluxos de trabalho de ML.
  registry: O SageMaker Model Registry cataloga modelos para produção e gerencia versões de modelos.
  registry-approval: No SageMaker Model Registry, definir o status de aprovação de uma versão de modelo como Approved pode acionar a implantação de CI/CD; o status pode ser definido manualmente ou por uma etapa de condição em um pipeline.
  model-monitor: O SageMaker Model Monitor monitora modelos em produção quanto a drift na qualidade dos dados, qualidade do modelo (como acurácia), viés e atribuição de features, em endpoints em tempo real ou trabalhos de transformação em lote.
  monitor-closed: O SageMaker Model Monitor não está mais aberto a novos clientes; clientes existentes podem continuar usando-o, mas não há novos recursos planejados.
  drift: Data drift é uma mudança significativa nos dados de entrada em comparação com os dados de treinamento; concept drift é uma mudança nas propriedades do alvo; ambos degradam o modelo e acionam o retreinamento.
  mlflow: O MLflow totalmente gerenciado no SageMaker AI rastreia experimentos e monitora o desempenho de modelos e aplicações de IA em uma única ferramenta.
  real-time: A inferência em tempo real (real-time inference) do SageMaker AI atende cargas de trabalho interativas com requisitos de baixa latência.
  serverless: O SageMaker AI Serverless Inference implanta modelos sem gerenciar infraestrutura e atende cargas de trabalho com períodos ociosos entre picos de tráfego que toleram inicializações a frio.
  async: A Asynchronous inference enfileira solicitações e as processa de forma assíncrona, para payloads de até 1 GB, tempos de processamento de até uma hora e necessidades de latência quase em tempo real.
  batch: A transformação em lote obtém inferências para grandes conjuntos de dados quando você não precisa de um endpoint persistente e também pode pré-processar conjuntos de dados.
  ops-burden: O Amazon Bedrock tem a menor carga operacional, o SageMaker AI gerencia instâncias enquanto você gerencia a pilha do modelo, e EC2, EKS ou ECS autogerenciados dão controle total e responsabilidade total; escolha a opção mais gerenciada que ofereça o controle necessário.
cards:
  reference-architectures-206:
    q: Quais são as seis fases do ciclo de vida de ML nas diretrizes do AWS Well-Architected e qual vem primeiro?
    a: Identificação do objetivo de negócio, formulação do problema de ML, processamento de dados, desenvolvimento do modelo, implantação e monitoramento. **Identificação do objetivo de negócio** vem primeiro.
  reference-architectures-207:
    q: Uma equipe quer usar ML para um problema que regras de negócio simples já resolvem bem. O que dizem as diretrizes do ciclo de vida?
    a: "Nem todo problema precisa de ML: quando regras resolvem, ou não há dados suficientes, ML é a abordagem errada."
  reference-architectures-208:
    q: Treinamento e inferência devem usar exatamente as mesmas transformações de features. Qual recurso do SageMaker AI ajuda?
    a: "**SageMaker Feature Store**, que armazena e compartilha features tanto para treinamento quanto para inferência."
  reference-architectures-209:
    q: Um modelo atinge 99% nos dados de treinamento, mas 70% em dados novos. Qual é o problema?
    a: "**Overfitting**: o modelo aprendeu os dados de treinamento em excesso. Um conjunto de holdout mostra essa diferença."
  reference-architectures-210:
    q: "Associe a opção de inferência do SageMaker AI: chamadas interativas de baixa latência, tráfego com períodos ociosos, payloads grandes processados em até uma hora e um conjunto de dados inteiro de uma vez."
    a: "**Real-time**, **Serverless Inference**, **Asynchronous inference** e **Batch transform**."
  reference-architectures-211:
    q: A acurácia de um modelo cai meses após a implantação porque o comportamento dos clientes mudou. O que é isso e o que detecta?
    a: "**Drift**: os dados de produção não correspondem mais aos dados de treinamento. O monitoramento, como o SageMaker Model Monitor, detecta o drift para que o modelo possa ser retreinado."
  reference-architectures-212:
    q: Quais recursos do SageMaker AI tornam o trabalho de ML repetível e governado?
    a: "**SageMaker Pipelines** automatiza as etapas como um DAG, **Model Registry** versiona e aprova modelos, e o **MLflow gerenciado** rastreia experimentos."
  reference-architectures-213:
    q: Uma equipe quer um modelo de IA generativa com o menor trabalho operacional, e outra quer controle total da pilha do modelo. O que atende a cada uma?
    a: O **Amazon Bedrock** tem a menor carga operacional (API gerenciada). O **SageMaker AI** gerencia instâncias enquanto você gerencia o modelo; EC2, EKS ou ECS autogerenciados dão controle total.
  reference-architectures-214:
    q: Qual ferramenta do SageMaker AI prepara e cria features dos dados, além de mostrar valores ausentes e outliers?
    a: "**SageMaker Data Wrangler**, agora parte do SageMaker Canvas, com seu relatório de qualidade de dados."
diagrams:
  ml-lifecycle-on-sagemaker:
    title: Dados viram features, um modelo treinado vira um endpoint e o drift inicia um retreinamento
    nodes:
      s3:
        label: Bucket S3
        sub: dados coletados
      wrangler:
        sub: preparar e criar features
        info: Agora faz parte do SageMaker Canvas. Seu relatório de qualidade de dados mostra problemas como valores ausentes e outliers.
      fs:
        sub: features compartilhadas
      train:
        label: Trabalho de treinamento
        sub: hiperparâmetros
        info: Avaliado em um conjunto de holdout que nunca viu; uma grande diferença entre acurácia de treinamento e de teste indica overfitting.
      pipe:
        sub: DAG repetível
      registry:
        sub: versões aprovadas
      mlflow:
        label: MLflow gerenciado
        sub: experimentos
      users:
        label: Aplicações
        sub: previsões
      endpoint:
        sub: inferência em tempo real
      monitor:
        sub: checagem de drift
        info: Não está mais aberto a novos clientes; clientes existentes continuam usando-o.
    groups:
      - Região
    steps:
      - Um pipeline do SageMaker executa as etapas abaixo como um DAG repetível, que é a base de MLOps.
      - "Depois que o objetivo de negócio e a formulação do problema são definidos, os dados coletados chegam ao S3 e o Data Wrangler os prepara: limpeza, transformação e engenharia de features."
      - As features vão para o Feature Store, para que treinamento e inferência usem as mesmas entradas transformadas.
      - Um trabalho de treinamento aprende com as features usando os hiperparâmetros escolhidos e é avaliado em um conjunto de holdout. O MLflow rastreia cada experimento.
      - O modelo treinado é registrado como uma nova versão. Aprová-la pode acionar a implantação.
      - O modelo aprovado executa em um endpoint em tempo real, e as aplicações o chamam para obter previsões de baixa latência.
      - O Model Monitor compara dados e previsões em produção com a linha de base do treinamento para detectar drift.
      - Se o drift for detectado, o pipeline é executado novamente para retreinar o modelo com novos dados.
---
Questões da certificação AI Practitioner citam uma etapa de um projeto de machine learning e perguntam qual componente ou recurso da AWS pertence a ela. Este design acompanha um modelo dos dados brutos até um endpoint monitorado, com o ciclo de MLOps que o retreina.

### Como funciona

1. Comece pelo objetivo de negócio e pela formulação do problema; só então colete dados.
2. O Data Wrangler prepara os dados, e o Feature Store mantém as features para treinamento e inferência.
3. Um trabalho de treinamento constrói o modelo, avaliado em um conjunto de holdout; o MLflow rastreia os experimentos.
4. O Model Registry versiona o modelo, e uma versão aprovada é implantada em um endpoint.
5. O monitoramento observa drift, e o SageMaker Pipelines executa novamente as etapas para retreinar.

| Fase do ciclo | Na AWS |
|---|---|
| Processamento de dados | S3, Data Wrangler, Feature Store |
| Desenvolvimento | Trabalhos de treinamento, MLflow |
| Implantação | Model Registry, endpoints SageMaker AI |
| Monitoramento | Model Monitor, checagem de drift |
| Automação (MLOps) | SageMaker Pipelines |

| Necessidade de inferência | Opção |
|---|---|
| Interativa, baixa latência | Endpoint em tempo real |
| Períodos ociosos entre picos | Serverless Inference |
| Payloads grandes, longa duração | Asynchronous inference |
| Conjunto inteiro, sem endpoint | Batch transform |

### Dicas para a prova

- Se a questão mencionar decidir se ML é necessário, pense na fase do objetivo de negócio.
- Se a questão mencionar reutilizar as mesmas features para treinamento e inferência, pense no Feature Store.
- Se a questão mencionar ótimo nos dados de treinamento, ruim em dados novos, pense em overfitting.
- Se a questão mencionar a qualidade do modelo cai ao longo do tempo, pense em drift e monitoramento.
- Se a questão mencionar fluxos de trabalho de ML repetíveis, pense no SageMaker Pipelines.

### Para lembrar

- Seis fases: objetivo de negócio, formulação, processamento de dados, desenvolvimento, implantação, monitoramento.
- Overfitting: alta variância; underfitting: impreciso também nos dados de treinamento.
- O Model Monitor está fechado a novos clientes; clientes existentes continuam usando-o.

> **Pegadinha:** Implantar um modelo não é a última etapa. Sem monitoramento, o drift passa despercebido e a acurácia cai silenciosamente.
