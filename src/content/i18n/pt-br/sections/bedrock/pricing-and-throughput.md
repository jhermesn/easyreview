---
source: 65be43b188c6
title: Preços, taxa de transferência e opções de inferência
facts:
  on-demand: A inferência sob demanda do Amazon Bedrock cobra por token de entrada e saída, sem custo quando ociosa; os preços variam por modelo, e modelos mais novos ou maiores geralmente custam mais.
  batch: A inferência em lote envia muitos prompts em um único trabalho e grava as respostas em um bucket do Amazon S3 de forma assíncrona.
  batch-price: A inferência em lote para modelos selecionados custa 50% menos que a inferência sob demanda.
  provisioned: O Provisioned Throughput adquire um nível mais alto de taxa de transferência para um modelo a um custo fixo, cobrado por hora em unidades de modelo, sem compromisso ou com prazo de 1 mês ou 6 meses; prazos mais longos recebem um desconto maior.
  provisioned-custom: Um modelo personalizado no Amazon Bedrock executa inferência em Provisioned Throughput adquirido ou, por meio de uma implantação de modelo personalizado, sob demanda, pagando apenas pelo que usar.
  tiers: O Amazon Bedrock possui quatro níveis de serviço de inferência; Reserved reserva capacidade para aplicações críticas, Priority oferece as respostas mais rápidas com custo premium, Standard é o padrão e Flex oferece desconto para cargas de trabalho que toleram processamento mais longo.
  cross-region: A Cross-Region inference roteia solicitações entre Regiões da AWS para obter mais taxa de transferência; um perfil geográfico mantém o processamento dentro de uma geografia, como EUA ou UE, enquanto um perfil global pode usar qualquer Região comercial compatível.
  caching: O Prompt caching pode reutilizar conteúdo longo e repetido de prompts em modelos compatíveis para reduzir a latência e os custos de tokens de entrada, mas o acerto de cache não é garantido.
  routing: O Intelligent prompt routing oferece um único endpoint serverless que prevê a qualidade da resposta e roteia cada solicitação para o melhor modelo dentro de uma família de modelos, otimizando qualidade e custo.
cards:
  bedrock-007:
    q: Uma empresa precisa resumir 2 milhões de documentos durante a noite e não precisa de respostas instantâneas. Qual opção do Amazon Bedrock custa menos?
    a: Inferência em lote, que processa prompts de forma assíncrona no Amazon S3 por cerca de 50% menos que o modo sob demanda em modelos compatíveis.
  bedrock-008:
    q: Uma empresa fez o ajuste fino de um modelo no Amazon Bedrock. Quais são as duas formas de executar inferência nesse modelo personalizado?
    a: Comprar Provisioned Throughput para capacidade dedicada ou criar uma implantação de modelo personalizado e invocá-lo sob demanda, pagando por uso.
  bedrock-009:
    q: Uma aplicação de alto volume precisa de taxa de transferência consistente e garantida de um modelo do Amazon Bedrock a um custo previsível. Qual opção se encaixa?
    a: Provisioned Throughput (unidades de modelo a um preço fixo por hora, mais barato com compromisso de 1 ou 6 meses).
  bedrock-010:
    q: Um chatbot envia o mesmo manual de 20 páginas a cada pergunta do usuário. Qual recurso do Amazon Bedrock pode reduzir o custo de tokens de entrada e a latência?
    a: O Prompt caching pode reutilizar o manual em cache, mas o acerto de cache não é garantido para toda solicitação.
  bedrock-011:
    q: Qual tipo de perfil de inferência do Amazon Bedrock pode aumentar a taxa de transferência mantendo o processamento dentro de uma geografia definida?
    a: Cross-Region inference geográfica com um perfil para a geografia necessária.
  bedrock-012:
    q: Qual recurso do Amazon Bedrock envia cada prompt para o modelo de uma família que deve respondê-lo melhor, equilibrando qualidade e custo?
    a: Intelligent prompt routing.
  bedrock-013:
    q: Uma equipe executa avaliações de modelos que podem esperar mais tempo pelas respostas. Qual nível de serviço do Amazon Bedrock reduz o custo?
    a: O nível Flex, com desconto para cargas de trabalho que toleram processamento mais longo.
  bedrock-014:
    q: Como o Provisioned Throughput do Amazon Bedrock afeta o custo da inferência de modelos?
    a: Ele oferece um nível mais alto de taxa de transferência a um custo fixo por hora, com descontos para compromissos mais longos.
---
Os preços do Bedrock seguem os tokens. A inferência sob demanda cobra cada token de entrada e saída; lote, cache, roteamento e níveis de serviço reduzem a conta ou aumentam o desempenho; o Provisioned Throughput compra capacidade reservada por hora.

### Como funciona

| Opção | Ideal para | Como você paga |
|---|---|---|
| Sob demanda (on-demand) | Tráfego variável ou com picos | Por token, nada quando ocioso |
| Inferência em lote | Grandes trabalhos que podem esperar | Por token, cerca de 50% menos |
| Provisioned Throughput | Alto volume constante; capacidade dedicada, inclusive para modelos personalizados | Por hora, por unidade de modelo |
| Nível Flex | Cargas tolerantes à latência | Por token com desconto |
| Nível Priority | Respostas mais rápidas | Por token com valor premium |

1. O Prompt caching pode reduzir custos e latência quando o mesmo contexto longo se repete, mas o acerto de cache não é garantido.
2. O Intelligent prompt routing envia prompts fáceis para modelos mais baratos dentro de uma família.
3. A Cross-Region inference adiciona taxa de transferência; perfis geográficos mantêm os dados em uma geografia.

### Dicas para a prova

- Se a questão mencionar grande volume e sem urgência de tempo, pense em inferência em lote.
- Se a questão mencionar executar um modelo personalizado (com ajuste fino) no Bedrock, pense em Provisioned Throughput para capacidade dedicada ou em uma implantação de modelo personalizado para uso sob demanda.
- Se a questão mencionar um prompt de sistema longo ou documento repetido, pense em Prompt caching.
- Se a questão mencionar que a inferência precisa de mais taxa de transferência dentro de um limite de residência de dados, pense em Cross-Region inference geográfica, pois seu perfil mantém o processamento dentro da geografia configurada.

### Para lembrar

- A contagem de tokens define o custo: prompts mais curtos e respostas limitadas custam menos.
- Provisioned Throughput: sem compromisso, 1 mês ou 6 meses; a cobrança continua até você excluí-lo.

> **Pegadinha:** O Provisioned Throughput não funciona por meio de perfis de Cross-Region inference; um modelo provisionado não pode pegar capacidade emprestada de outras Regiões.
