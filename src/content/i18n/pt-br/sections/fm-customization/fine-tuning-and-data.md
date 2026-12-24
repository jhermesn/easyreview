---
source: 70669e5fa84a
title: Métodos de ajuste fino e dados de treinamento
facts:
  fine-tuning: O ajuste fino (fine-tuning) treina novamente um modelo de base pré-treinado no seu próprio conjunto de dados menor e altera os pesos do modelo.
  two-approaches: "O SageMaker JumpStart oferece duas abordagens principais de ajuste fino: adaptação de domínio em dados específicos do domínio e ajuste fino baseado em instruções com exemplos de prompt e resposta."
  domain-adaptation: O ajuste fino de adaptação de domínio adapta um modelo pré-treinado com dados limitados específicos do domínio quando a engenharia de prompts não oferece personalização suficiente.
  transfer: O aprendizado por transferência (transfer learning) faz o ajuste fino de um modelo pré-treinado em uma tarefa para uma nova tarefa relacionada, permitindo adaptação mais rápida e com menos dados e computação do que treinar do zero.
  rlhf: No aprendizado por reforço com feedback humano (RLHF), humanos avaliam ou classificam as respostas do modelo, e esse feedback treina o modelo para gerar respostas preferidas pelas pessoas.
  lora: O LoRA (Low-Rank Adaptation) treina um pequeno conjunto de pesos de adaptador com menor custo e treinamento mais rápido, enquanto o ajuste fino completo atualiza todos os pesos para uma personalização mais profunda.
  data-quality: Os dados de ajuste fino devem priorizar qualidade em vez de quantidade, usar rótulos precisos, refletir de perto os casos de uso em produção e incluir exemplos variados, níveis de dificuldade e casos extremos para evitar overfitting.
  data-size: Para o ajuste fino supervisionado de modelos Amazon Nova, o tamanho recomendado do conjunto de dados é de 2.000 a 10.000 amostras, com mínimo de 200.
  rlhf-steps: O RLHF coleta prompts humanos e respostas ideais, faz o ajuste fino de um modelo pré-treinado, treina um modelo de recompensa separado a partir das preferências humanas entre respostas e usa esse modelo de recompensa para otimizar o modelo de linguagem com aprendizado por reforço.
  consistent: A AWS afirma que algumas centenas de exemplos de ajuste fino consistentes e de alta qualidade costumam superar milhares de exemplos ruidosos ou contraditórios, e recomenda remover duplicatas antes do treinamento.
cards:
  fm-customization-008:
    q: Uma equipe treina um modelo em pares de prompt e resposta que mostram como seguir instruções para suas tarefas. Qual é essa abordagem de ajuste fino?
    a: Ajuste fino baseado em instruções (instruction tuning).
  fm-customization-009:
    q: As respostas de um chatbot são precisas, mas soam robóticas. Revisores humanos classificam pares de respostas e essas classificações treinam o modelo. Qual é essa técnica?
    a: Aprendizado por reforço com feedback humano (RLHF).
  fm-customization-010:
    q: Um modelo treinado para reconhecer animais é adaptado para reconhecer raças de cães com um conjunto de dados pequeno. Qual é esse conceito de ML?
    a: Aprendizado por transferência (transfer learning), que reutiliza o conhecimento de um modelo pré-treinado para uma tarefa relacionada.
  fm-customization-011:
    q: Cite quatro qualidades de um bom conjunto de dados para ajuste fino.
    a: "Quaisquer quatro entre: rótulos precisos, representativo do uso em produção, diverso (ampla variedade de entradas e casos extremos), formato de saída consistente, amostras suficientes, curado e livre de contradições."
  fm-customization-012:
    q: Um modelo com ajuste fino tem bom desempenho em uma linha de produtos e desempenho ruim em outras quatro. Qual é o provável problema nos dados e a solução?
    a: Os dados de treinamento não eram representativos. Adicione exemplos rotulados de todas as linhas de produtos e faça o ajuste fino novamente.
  fm-customization-013:
    q: Qual tipo de treinamento de ajuste fino é mais barato e rápido por treinar apenas pequenos pesos de adaptador?
    a: LoRA (Low-Rank Adaptation). O ajuste fino completo atualiza todos os pesos.
  fm-customization-014:
    q: Um conjunto de dados de ajuste fino maior sempre supera um conjunto menor e cuidadosamente curado?
    a: "Não. A qualidade vem primeiro: exemplos precisos, representativos e diversos importam mais do que volume bruto."
  fm-customization-015:
    q: No RLHF, o que transforma as preferências humanas em algo que o aprendizado por reforço consegue otimizar automaticamente?
    a: Um modelo de recompensa separado, treinado nas escolhas humanas entre respostas. Ele passa a atuar como a função de recompensa que otimiza o modelo de linguagem.
  fm-customization-045:
    q: Um conjunto de dados de ajuste fino tem milhares de exemplos, mas prompts semelhantes têm respostas contraditórias. Adicionar mais dados ou limpar?
    a: |-
      **Limpar.** Remova duplicatas e resolva contradições.
      Um conjunto menor e consistente costuma superar um maior e ruidoso.
---
O ajuste fino continua treinando um modelo pré-treinado nos seus dados, alterando seus pesos. Os dados definem o resultado: exemplos precisos, representativos e variados importam mais do que volume.

### Como funciona

| Método | Dados | Objetivo |
|---|---|---|
| Instruction tuning | Pares de prompt e resposta | Seguir instruções da tarefa |
| Adaptação de domínio | Texto do domínio | Aprender a linguagem da área |
| Transfer learning | Conjunto de dados pequeno para uma tarefa relacionada | Reutilizar o que o modelo já sabe |
| RLHF | Classificações humanas de respostas | Alinhar às preferências humanas |
| LoRA | Mesmos dados, pequenos adaptadores | Ajuste mais barato e rápido |

1. Faça a curadoria dos dados: remova duplicatas, contradições e erros, rotule com consistência, remova PII e cubra todos os casos que o modelo verá.
2. Divida em conjuntos de treinamento e validação.
3. Treine, avalie contra uma linha de base e repita.

O LoRA segue a mesma ideia do transfer learning, em que a maior parte de uma rede pré-treinada é reutilizada: os pesos aprendidos permanecem e apenas uma pequena parte é treinada.

### Dicas para a prova

- Se a questão mencionar que exemplos de prompt e resposta ensinam uma tarefa ao modelo, pense em ajuste fino baseado em instruções.
- Se a questão mencionar que humanos classificam respostas para melhorar o modelo, pense em RLHF.
- Se a questão mencionar para reutilizar um modelo treinado em uma tarefa relacionada, pense em transfer learning.
- Se a questão mencionar que o modelo ajustado falha em casos ausentes dos dados de treinamento, pense em dados não representativos; adicione esses exemplos.

### Para lembrar

- O ajuste fino altera pesos; ele exige dados curados e rotulados.
- Nova SFT: 2.000 a 10.000 amostras recomendadas, mínimo de 200.

> **Pegadinha:** O RLHF treina o modelo com preferências humanas. Um trabalho de avaliação humana apenas pontua modelos e não altera nada.
