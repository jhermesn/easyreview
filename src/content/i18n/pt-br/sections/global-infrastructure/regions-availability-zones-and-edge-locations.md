---
source: 20bca7ca9898
title: Regiões, Zonas de Disponibilidade e locais de borda
facts:
  region: Uma Região é uma localização geográfica onde a AWS agrupa data centers; cada Região é composta por várias Zonas de Disponibilidade independentes e fisicamente separadas.
  three-azs: Cada Região pública da AWS tem pelo menos três Zonas de Disponibilidade.
  region-isolation: As Regiões são isoladas e independentes umas das outras, o que limita uma falha de serviço a uma única Região.
  data-stays: Os recursos e dados criados em uma Região não existem em nenhuma outra Região, a menos que você os replique ou copie.
  choose-region: Escolha uma Região que tenha os serviços e recursos de que você precisa, que esteja próxima da maioria dos seus usuários para obter menor latência e que atenda aos seus requisitos legais.
  az: Uma Zona de Disponibilidade é um ou mais data centers discretos com energia, rede e conectividade independentes e redundantes em uma Região.
  az-distance: As Zonas de Disponibilidade em uma Região ficam a até cerca de 100 km (60 milhas) de distância entre si para evitar falhas correlacionadas, mas próximas o suficiente para replicação síncrona com latência de milissegundos de um dígito.
  az-no-shared: Pontos comuns de falha, como geradores e equipamentos de refrigeração, não são compartilhados entre as Zonas de Disponibilidade, que são abastecidas por diferentes subestações de energia.
  multi-az: Uma aplicação que usa várias Zonas de Disponibilidade fica mais protegida contra problemas que afetam uma Zona de Disponibilidade e, se arquitetada corretamente, permanece no ar quando uma falha.
  az-code: O código de uma Zona de Disponibilidade é o código da Região seguido por uma letra, como us-east-2a.
  edge: O DNS roteia uma solicitação do CloudFront para o local de borda (ponto de presença) que melhor pode atendê-la, normalmente o mais próximo em latência, que retorna conteúdo em cache ou o busca na origem.
  regional-edge-cache: Os caches de borda regionais do CloudFront mantêm o conteúdo mais próximo dos visualizadores mesmo quando ele não é popular o suficiente para permanecer em um local de borda.
  global-services: Alguns serviços da AWS são globais dentro de uma partição, como IAM, AWS Organizations, Amazon CloudFront, AWS Global Accelerator e Amazon Route 53; a maioria dos serviços, como EC2, RDS e Lambda, é Regional.
  s3-namespace: Por padrão, os nomes de buckets de uso geral do S3 devem ser exclusivos em todas as contas da AWS em uma partição, mas cada bucket é criado em uma Região.
  regional-endpoints: A maioria dos serviços da AWS, como Amazon EC2, Amazon RDS, AWS Lambda e Amazon Rekognition, possui endpoints Regionais, portanto seus recursos residem na Região escolhida.
  az-ids: A AWS mapeia Zonas de Disponibilidade físicas para nomes de AZ aleatoriamente por conta, portanto us-east-1a pode diferir entre contas; o ID da AZ (como use1-az1) identifica a mesma zona física em todas as contas.
  zonal-services: Serviços zonais, como Amazon EC2 e Amazon EBS, criam recursos em uma Zona de Disponibilidade escolhida por você, e cada zona falha de forma independente.
  ebs-one-zone: Um volume do EBS armazena seus dados em uma Zona de Disponibilidade por padrão; um volume multi-AZ é replicado de forma síncrona entre duas.
  regional-services: Serviços Regionais, como o Amazon S3, são construídos em várias Zonas de Disponibilidade de uma Região e distribuem dados e solicitações entre elas.
  govcloud: O AWS GovCloud (US) consiste em Regiões isoladas projetadas para cargas de trabalho com requisitos regulatórios e de conformidade específicos dos EUA.
  sts-endpoints: O AWS STS fornece um endpoint global e endpoints Regionais.
  az-spare-capacity: Uma carga de trabalho pode pré-provisionar capacidade suficiente nas Zonas de Disponibilidade sobreviventes para suportar sua carga após a falha de uma zona.
cards:
  global-infrastructure-001:
    q: Como as Regiões da AWS e as Zonas de Disponibilidade se relacionam entre si?
    a: Uma Região é uma área geográfica que contém várias Zonas de Disponibilidade isoladas. Cada Região pública tem pelo menos três.
  global-infrastructure-002:
    q: Para uma carga de trabalho da AWS projetada para resistir a uma falha de infraestrutura local, por que distribuir recursos entre Zonas de Disponibilidade pode reduzir o risco de falha compartilhada?
    a: Cada Zona de Disponibilidade consiste em um ou mais data centers com energia, rede e conectividade independentes e redundantes dentro de uma Região.
  global-infrastructure-003:
    q: Uma empresa executa seus servidores web em uma Zona de Disponibilidade e quer que a aplicação sobreviva à perda dessa zona. O que ela deve fazer?
    a: Executar os servidores em pelo menos duas Zonas de Disponibilidade da Região. As AZs não compartilham pontos únicos de falha, então uma pode falhar enquanto as outras continuam atendendo.
  global-infrastructure-004:
    q: Por que um banco de dados pode replicar de forma síncrona entre Zonas de Disponibilidade na mesma Região da AWS?
    a: As AZs são próximas o suficiente (até cerca de 100 km de distância) para latência de milissegundos de um dígito, enquanto estão distantes o suficiente para evitar falhas correlacionadas.
  global-infrastructure-005:
    q: Uma empresa armazena dados em um bucket do Amazon S3 em uma Região da AWS. A AWS copia esses dados para outras Regiões automaticamente?
    a: Não. Os dados permanecem em sua Região, a menos que você os replique ou copie.
  global-infrastructure-006:
    q: Quais três fatores uma empresa deve avaliar ao escolher uma Região da AWS?
    a: |-
      - Se os serviços e recursos de que precisa estão disponíveis lá
      - Proximidade com a maioria dos usuários, para menor latência
      - Requisitos legais e de residência de dados
  global-infrastructure-007:
    q: Qual é o papel dos locais de borda na infraestrutura global da AWS?
    a: Eles entregam conteúdo do Amazon CloudFront a partir do local mais próximo do usuário, retornando conteúdo em cache ou buscando-o na origem.
  global-infrastructure-009:
    q: Uma interrupção em uma Região da AWS normalmente afeta cargas de trabalho em execução em outras Regiões?
    a: Não. As Regiões são isoladas e independentes, o que limita uma falha de serviço a uma Região.
  global-infrastructure-010:
    q: Zonas de Disponibilidade são a mesma coisa que locais de borda?
    a: Não. AZs são data centers dentro de uma Região onde você executa recursos. Locais de borda são sites separados que armazenam em cache e entregam conteúdo, como conteúdo do CloudFront, perto dos usuários.
  global-infrastructure-016:
    q: "Quais destes serviços da AWS são globais em vez de Regionais: IAM, Amazon CloudFront, Amazon EC2, Amazon RDS, Amazon Route 53?"
    a: IAM, CloudFront e Route 53. EC2 e RDS são Regionais.
  global-infrastructure-017:
    q: O Amazon S3 é um serviço global porque os nomes de buckets são exclusivos mundialmente?
    a: Não. Os nomes de buckets compartilham um namespace global por padrão, mas cada bucket e seus dados residem em uma Região.
  global-infrastructure-019:
    q: Como as Regiões da AWS e as Zonas de Disponibilidade se relacionam?
    a: Cada Região da AWS é uma localização geográfica composta por várias Zonas de Disponibilidade independentes e fisicamente separadas.
  global-infrastructure-020:
    q: Por que usar várias Zonas de Disponibilidade pode melhorar a disponibilidade de uma aplicação?
    a: Uma aplicação projetada em várias Zonas de Disponibilidade fica mais protegida contra uma falha que afete uma zona.
  global-infrastructure-021:
    q: "Classifique estes serviços por escopo: IAM, CloudFront, Route 53, S3, EFS, AWS Batch, EC2, EBS."
    a: "Global: IAM, CloudFront, Route 53. Regional: S3, EFS, AWS Batch. Zonal: instâncias do EC2 e volumes do EBS, que residem em uma Zona de Disponibilidade por padrão."
  global-infrastructure-023:
    q: Por que as Zonas de Disponibilidade na mesma Região da AWS não compartilham pontos únicos de falha?
    a: As Zonas de Disponibilidade são abastecidas por diferentes subestações de energia e não compartilham pontos comuns de falha, como geradores e equipamentos de refrigeração.
  global-infrastructure-024:
    q: Como serviços Regionais da AWS, como o Amazon S3, alcançam alta disponibilidade dentro de uma Região?
    a: Eles são construídos em várias Zonas de Disponibilidade em uma Região e distribuem dados e solicitações entre elas.
  global-infrastructure-026:
    q: Como uma carga de trabalho Multi-AZ pode evitar esperar por nova capacidade após a falha de uma Zona de Disponibilidade?
    a: Pré-provisionando capacidade suficiente nas Zonas de Disponibilidade sobreviventes para suportar a carga de trabalho.
diagrams:
  region-azs-edge:
    title: Uma Região, suas Zonas de Disponibilidade e locais de borda
    nodes:
      az-a:
        label: Zona de Disponibilidade A
      az-b:
        label: Zona de Disponibilidade B
      az-c:
        label: Zona de Disponibilidade C
      edge:
        label: Local de borda
        sub: cache do CloudFront
      users:
        label: Usuários
    groups:
      - Região da AWS
    steps:
      - Os usuários acessam o local de borda mais próximo, que responde a partir do cache quando possível.
      - Em caso de falha de cache, o local de borda busca o conteúdo na origem na Região.
---
A infraestrutura global da AWS tem três blocos de construção. Uma Região é uma área geográfica. Dentro dela, as Zonas de Disponibilidade (AZs) são grupos isolados de data centers. Os locais de borda, fora das Regiões, entregam conteúdo perto dos usuários. Regiões · Zonas de Disponibilidade

### Como funciona

1. Você escolhe uma Região para cada recurso. As Regiões são isoladas umas das outras, e os dados permanecem em sua Região, a menos que você os copie.
2. Dentro da Região, você distribui os recursos por duas ou mais AZs. Cada AZ tem sua própria energia, rede e conectividade, e as AZs não compartilham geradores nem refrigeração.
3. As AZs são próximas o suficiente para replicação síncrona, portanto um banco de dados ou uma frota com balanceamento de carga pode abranger várias delas.
4. Os locais de borda armazenam conteúdo em cache para o Amazon CloudFront perto dos usuários; em uma falha de cache, eles o buscam na origem na Região.

| Bloco de construção | O que é | Usado para |
|---|---|---|
| Região | Área geográfica com pelo menos três AZs | Onde recursos e dados residem; latência, residência de dados |
| Zona de Disponibilidade | Um ou mais data centers com energia e rede independentes | Alta disponibilidade dentro de uma Região |
| Local de borda | Ponto de cache perto dos usuários | Entrega rápida de conteúdo com CloudFront |

### Dicas para a prova

- Se a questão mencionar que uma carga de trabalho deve sobreviver à falha de uma zona sem provisionar capacidade, pense em capacidade reserva entre Zonas de Disponibilidade, pois as zonas restantes devem suportar a carga.
- Se a questão mencionar chamar o AWS STS em uma Região específica, pense em seu endpoint Regional, pois o STS fornece endpoints Regionais e globais.
- Se a questão mencionar que uma carga de trabalho tem requisitos regulatórios do governo dos EUA, pense no AWS GovCloud (US), pois suas Regiões isoladas são projetadas para essas necessidades.
- Se a questão mencionar sobreviver à falha de um data center, pense em várias Zonas de Disponibilidade.
- Se a questão mencionar que usuários distantes veem conteúdo estático lento, pense em locais de borda com CloudFront.
- Se a questão mencionar que os dados devem permanecer em um país, pense em escolher uma Região lá; os dados permanecem em sua Região, a menos que sejam copiados.

### Para lembrar

- Toda Região pública tem pelo menos três AZs.
- As AZs ficam a até cerca de 100 km (60 milhas) de distância, com latência de milissegundos de um dígito entre elas.
- Os códigos das AZs são o código da Região mais uma letra, como us-east-2a.
- Global: IAM, Organizations, CloudFront, Route 53, Global Accelerator. A maioria dos outros é Regional.

> **Pegadinha:** Uma única AZ não tem alta disponibilidade. Uma única AZ pode falhar como uma unidade, portanto a alta disponibilidade exige pelo menos duas AZs.
