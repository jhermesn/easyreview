---
source: accdfcace3f3
title: Opções de compra
facts:
  options: As opções de compra do EC2 são On-Demand Instances, Savings Plans, Reserved Instances, Spot Instances, Dedicated Hosts, Dedicated Instances e Capacity Reservations.
  on-demand: On-Demand Instances são pagas por segundo pelas instâncias iniciadas, sem compromisso.
  prefer-sp: A AWS recomenda Savings Plans em vez de Reserved Instances; ambos oferecem até 72% de desconto sobre On-Demand, mas Savings Plans não prendem você a uma configuração de instância.
  spot: Spot Instances usam capacidade ociosa do EC2 com preços reduzidos; o EC2 pode recuperar essa capacidade, portanto são indicadas para trabalhos interrompíveis e com flexibilidade de tempo, como processamento em lote (batch) e análise de dados.
  spot-notice: "Os avisos de interrupção de Spot no EC2 são de melhor esforço (best effort): avisos de parada e encerramento dão dois minutos de antecedência, enquanto o aviso de hibernação chega no momento em que a hibernação começa."
  capacity-reservations: Capacity Reservations reservam capacidade para instâncias EC2 em uma Zona de Disponibilidade específica.
  payment: Savings Plans podem ser pagos com All Upfront, Partial Upfront ou No Upfront.
  per-second: On-Demand Instances são cobradas por segundo enquanto estão em execução, com mínimo de 60 segundos.
  stopped-billing: Uma instância EC2 parada (stopped) não é cobrada pelo uso nem pela transferência de dados, mas os volumes EBS anexados continuam sendo cobrados.
  vcpu-quota: As cotas de On-Demand Instances são contabilizadas em vCPUs por conta e por Região, independentemente dos tipos de instância; inicializações que excederem a cota falham até que você solicite um aumento.
  cr-billing: Uma Capacity Reservation é cobrada pela tarifa On-Demand, havendo ou não instâncias em execução nela; Savings Plans e Reserved Instances regionais podem aplicar seu desconto a ela.
  sp-hourly: Savings Plans são um compromisso de uma quantia fixa de uso de computação por hora durante um ou três anos, em troca de preços menores que os de On-Demand; são um modelo de preços, não capacidade reservada.
  scheduled-unavailable: Scheduled Instances não estão mais disponíveis para compra.
  host-billing: O preço de um Dedicated Host On-Demand varia conforme a família de instâncias e a Região, e o host alocado é cobrado independentemente do número ou tamanho das instâncias nele.
  host-payment: O preço de Dedicated Host varia de acordo com a opção de pagamento.
  dedicated-instance-billing: Dedicated Instances são cobradas pelo uso da instância em hardware de locatário único (single-tenant).
  on-demand-interruption-control: Clientes de EC2 On-Demand escolhem quando parar, hibernar ou encerrar suas instâncias; Spot Instances também podem ser interrompidas quando o EC2 recupera capacidade.
  free-tier-eligibility: O EC2 Free Tier lista os tipos de instância elegíveis e fornece créditos de uso para contas elegíveis.
  ri-hourly-benefit: Um benefício de cobrança de Reserved Instance do EC2 cobre no máximo 3.600 segundos de uso de instância correspondente por hora do relógio; o uso excedente é cobrado pelas tarifas On-Demand.
  dedicated-instance: Dedicated Instances executam em hardware de locatário único (single-tenant); elas não oferecem a visibilidade em nível de host, o controle de posicionamento nem o licenciamento por núcleo dos Dedicated Hosts.
  dedicated-host: Um Dedicated Host é um servidor físico totalmente dedicado às suas instâncias, o que permite usar licenças de software por soquete, por núcleo ou por VM.
  regional: Uma Reserved Instance regional não reserva capacidade, mas seu desconto se aplica em qualquer Zona de Disponibilidade da Região e, para Linux/Unix com locação (tenancy) padrão, a qualquer tamanho dentro da família de instâncias.
  zonal: Uma Reserved Instance zonal reserva capacidade em uma Zona de Disponibilidade específica, e seu desconto se aplica apenas a essa AZ, família de instâncias e tamanho.
cards:
  ec2-237:
    q: Como uma nova conta AWS deve verificar se uma instância EC2 se qualifica para o uso do Free Tier?
    a: Verificando os tipos de instância elegíveis atuais e os créditos da conta.
  ec2-037:
    q: Um job em lote (batch) pode parar e reiniciar a qualquer momento. Qual opção de compra do EC2 é a mais barata?
    a: Spot Instances, que usam capacidade ociosa com grandes descontos e podem ser interrompidas.
  ec2-039:
    q: Um desenvolvedor precisa de uma instância EC2 para um teste curto de duração desconhecida e sem compromisso. Qual opção de compra se aplica?
    a: On-Demand Instances, cobradas por segundo e sem compromisso.
  ec2-041:
    q: Uma empresa precisa de capacidade EC2 garantida em uma Zona de Disponibilidade para um evento de lançamento, sem compromisso de longo prazo. Qual opção se aplica?
    a: On-Demand Capacity Reservations, que reservam capacidade em uma AZ específica.
  ec2-042:
    q: Um banco de dados de produção que nunca pode parar deve rodar em Spot Instances para economizar dinheiro?
    a: Não. A capacidade Spot pode ser interrompida e os avisos de interrupção são de melhor esforço. Use capacidade On-Demand com um desconto adequado, se necessário.
  ec2-043:
    q: "Qual é o desconto baseado em compromisso recomendado pela AWS para o EC2 hoje: Savings Plans ou Reserved Instances?"
    a: Savings Plans. Ambos oferecem até 72% de desconto sobre On-Demand, mas Savings Plans não prendem você a uma configuração de instância.
  ec2-051:
    q: Qual é o período mínimo de cobrança quando uma instância EC2 On-Demand é iniciada?
    a: 60 segundos. Depois disso, On-Demand Instances são cobradas por segundo.
  ec2-086:
    q: Em qual estado da instância apenas o armazenamento EBS é cobrado, e não a instância em si?
    a: Parada (Stopped). O uso da instância deixa de ser cobrado, mas os volumes EBS anexados continuam sendo cobrados.
  ec2-089:
    q: Um script que inicia muitas instâncias On-Demand em uma Região falha depois que algumas dezenas são iniciadas com sucesso. Qual limite provavelmente está envolvido?
    a: A cota de On-Demand Instances, medida em vCPUs por conta e por Região. Solicite um aumento pelo Service Quotas.
  ec2-105:
    q: Uma equipe compra um Compute Savings Plan para garantir que haverá capacidade para um grande lançamento. Isso é suficiente?
    a: Não. Savings Plans apenas reduzem preços para uso horário comprometido; para reservar capacidade em uma Zona de Disponibilidade, use uma On-Demand Capacity Reservation.
  ec2-206:
    q: Por que uma carga de trabalho em lote (batch) do Amazon EC2 deve tolerar interrupções antes de usar Spot Instances?
    a: O EC2 pode recuperar a capacidade ociosa. Spot é adequado para trabalhos que toleram interrupções.
  ec2-212:
    q: Uma carga de trabalho do Amazon EC2 não pode tolerar a recuperação de capacidade ociosa. Qual opção de compra dá ao cliente o controle do momento de parar, hibernar e encerrar?
    a: On-Demand Instances. Spot Instances podem ser interrompidas quando o EC2 precisar de sua capacidade.
  ec2-127:
    q: Uma Amazon EC2 Dedicated Instance oferece a mesma visibilidade de host físico e o mesmo suporte a licenciamento por núcleo que um Dedicated Host?
    a: Não. Dedicated Instances executam em hardware de locatário único, mas apenas Dedicated Hosts oferecem visibilidade em nível de host, controle de posicionamento e licenciamento de software por núcleo.
  ec2-044:
    q: Qual é a diferença entre uma Reserved Instance regional e uma zonal no EC2?
    a: |-
      - Regional: sem reserva de capacidade; o desconto se aplica em qualquer AZ e, para Linux, a qualquer tamanho na família
      - Zonal: reserva capacidade em uma AZ; o desconto vale apenas para essa AZ, família e tamanho
  ec2-049:
    q: Uma Reserved Instance regional garante capacidade no EC2?
    a: Não. Apenas uma Reserved Instance zonal (ou uma Capacity Reservation) reserva capacidade, em uma única AZ.
---
O Amazon EC2 cobra pela mesma instância de formas diferentes, dependendo do nível de compromisso assumido e de quanto você aceita interrupções. Escolher bem pode reduzir drasticamente os custos de computação.

### Como funciona

| Opção | Principal diferença |
|---|---|
| On-Demand | Sem compromisso; cobrança por segundo em execução |
| Savings Plans | Compromisso de uso de computação por hora por 1 ou 3 anos |
| Reserved Instances | Compromisso ligado a uma configuração de instância; até 72% de desconto sobre On-Demand |
| Spot Instances | Capacidade ociosa com desconto que o EC2 pode recuperar |
| Dedicated Hosts | O preço On-Demand cobra pelo host alocado, independentemente do número ou tamanho das instâncias |
| Dedicated Instances | O uso da instância é cobrado em hardware de locatário único |
| Capacity Reservations | Reservam capacidade do EC2 em uma Zona de Disponibilidade específica |

1. Comece com On-Demand enquanto o uso for desconhecido.
2. Cubra o uso constante com Savings Plans; a AWS os recomenda em vez de Reserved Instances.
3. Mova cargas de trabalho tolerantes a falhas para Spot. Os avisos são de melhor esforço; avisos de parada e encerramento dão dois minutos, enquanto a hibernação começa imediatamente.
4. O preço de Dedicated Host On-Demand varia por família de instâncias e Região; o host alocado é cobrado independentemente do número ou tamanho das instâncias nele.

Spot usa capacidade ociosa que o EC2 pode recuperar. Selecione essa opção para trabalhos que toleram interrupções e horários de execução flexíveis.

On-Demand dá ao cliente o controle do momento da interrupção. Spot também permite que o EC2 recupere capacidade; portanto, considere essa diferença operacional ao escolher uma opção de compra.

### Dicas para a prova

- Se a questão pedir para escolher uma instância EC2 para uso do Free Tier, pense em tipos de instância elegíveis e créditos disponíveis, pois ambos afetam o benefício.
- Se a questão comparar custos de Dedicated Host On-Demand e Dedicated Instance, pense em por host versus por instância, pois o host alocado é cobrado independentemente da quantidade de instâncias.
- Se a questão mencionar comprar uma nova Scheduled Instance, pense em indisponível, pois o EC2 não vende mais Scheduled Instances.
- Se a questão mencionar compromisso com uma quantia fixa de uso de computação por hora durante um ou três anos, pense em Savings Plans.
- Se a questão mencionar que pode ser interrompida ou horários de início flexíveis, pense em Spot.
- Se a questão mencionar curto prazo, imprevisível e sem compromisso, pense em On-Demand.
- Se a questão mencionar reservar capacidade do EC2 em uma Zona de Disponibilidade, pense em Capacity Reservations.
- Se a questão mencionar reservar capacidade do EC2 em uma Zona de Disponibilidade, pense em uma Reserved Instance zonal ou em uma Capacity Reservation, pois uma Reserved Instance regional oferece desconto sem reservar capacidade.

### Para lembrar

- Um benefício de Reserved Instance cobre até 3.600 segundos de uso correspondente por hora do relógio.
- Savings Plans: 1 ou 3 anos; Savings Plans e Reserved Instances podem oferecer até 72% de desconto sobre On-Demand.
- Avisos de Spot: melhor esforço; dois minutos para parada ou encerramento, hibernação imediata.
- Pagamento de Savings Plans: All Upfront, Partial Upfront ou No Upfront.
- On-Demand: por segundo, mínimo de 60 segundos.
- Dedicated Hosts, e não Dedicated Instances, oferecem visibilidade em nível de host, controle de posicionamento e licenciamento por núcleo.

> **Pegadinha:** Um Savings Plan é um modelo de preços, não capacidade reservada. Use uma Capacity Reservation quando o requisito for reservar capacidade em uma Zona de Disponibilidade.
