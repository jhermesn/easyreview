---
source: 95ebe3ebbd19
title: Segurança da nuvem e na nuvem
facts:
  shared: A segurança e a conformidade são uma responsabilidade compartilhada entre a AWS e o cliente, comumente descrita como segurança da nuvem versus segurança na nuvem.
  aws-part: A AWS opera, gerencia e controla os componentes desde o sistema operacional do host e a camada de virtualização até a segurança física das instalações onde o serviço é executado.
  of-cloud: Segurança da nuvem significa que a AWS protege a infraestrutura que executa os serviços da AWS; auditores terceirizados testam e verificam regularmente a eficácia dessa segurança.
  in-cloud: Segurança na nuvem é a parte do cliente; ela é determinada pelos serviços utilizados e também depende da confidencialidade dos dados, dos requisitos da empresa e das leis e regulamentações aplicáveis.
  ec2: Para o Amazon EC2, um serviço IaaS, o cliente gerencia o sistema operacional convidado, incluindo atualizações e patches de segurança, qualquer software instalado nas instâncias e a configuração de firewall do grupo de segurança.
  abstracted: Para serviços abstraídos, como Amazon S3 e Amazon DynamoDB, a AWS opera a camada de infraestrutura, o sistema operacional e a plataforma; os clientes gerenciam seus dados, incluindo opções de criptografia, classificam seus ativos e usam o IAM para aplicar permissões.
  rds-patching: O Amazon RDS agenda automaticamente a aplicação de patches obrigatórios no sistema operacional e no banco de dados relacionados à segurança e à confiabilidade da instância.
  lambda-runtime: Para funções do Lambda em runtimes gerenciados, o Lambda aplica atualizações de segurança do runtime automaticamente por padrão, assumindo a responsabilidade pela aplicação de patches no runtime.
  inherited: Controles herdados são totalmente herdados da AWS, como controles físicos e ambientais.
  shared-controls: "Controles compartilhados se aplicam às camadas da AWS e do cliente em contextos separados: gerenciamento de patches, gerenciamento de configurações e conscientização e treinamento."
  customer-specific: Controles específicos do cliente são de responsabilidade exclusiva do cliente, com base nas aplicações que ele implanta nos serviços da AWS.
  global-infra: "A AWS é responsável pela infraestrutura global que executa os serviços da AWS: as Regiões, Zonas de Disponibilidade e locais de borda."
  zone-security: "A AWS cita a proteção de serviços e comunicações, ou segurança de zona, como exemplo de controle específico do cliente: o cliente pode precisar rotear ou zonear dados dentro de ambientes de segurança específicos."
  media-destruction: Quando um dispositivo de armazenamento que continha dados de clientes chega ao fim da vida útil, a AWS o descomissiona com um processo documentado de destruição de mídia, como parte da segurança da nuvem.
  inherit-practices: Os clientes da AWS herdam as práticas recomendadas de políticas, arquitetura e processos operacionais da AWS.
cards:
  shared-responsibility-001:
    q: No modelo de responsabilidade compartilhada da AWS, o que significa "segurança da nuvem" versus "segurança na nuvem"?
    a: |-
      - Da nuvem: a AWS protege a infraestrutura que executa os serviços da AWS, das instalações ao SO do host e à camada de virtualização
      - Na nuvem: o cliente protege o que coloca e configura nela
  shared-responsibility-002:
    q: Uma empresa executa uma aplicação no Amazon EC2. Quem aplica patches no sistema operacional convidado da instância?
    a: O cliente. O EC2 é IaaS, portanto o cliente gerencia o SO convidado, o software instalado e os grupos de segurança.
  shared-responsibility-003:
    q: Uma empresa armazena arquivos no Amazon S3. O que continua sendo responsabilidade da empresa no modelo de responsabilidade compartilhada da AWS?
    a: Seus dados, incluindo opções de criptografia, classificação de ativos e permissões do IAM. A AWS opera a infraestrutura, o SO e a plataforma.
  shared-responsibility-004:
    q: Quem aplica patches no mecanismo de banco de dados e no sistema operacional de uma instância de banco de dados do Amazon RDS?
    a: A AWS. O Amazon RDS agenda os patches obrigatórios do SO e do banco de dados para segurança e confiabilidade.
  shared-responsibility-005:
    q: Quem atualiza o runtime gerenciado de uma função do AWS Lambda com patches de segurança?
    a: A AWS. O Lambda aplica atualizações de runtime gerenciado automaticamente por padrão. O cliente continua responsável pelo código da função e pelas permissões.
  shared-responsibility-006:
    q: Qual tipo de controle de responsabilidade compartilhada da AWS é totalmente herdado da AWS?
    a: Controles herdados, como controles físicos e ambientais.
  shared-responsibility-007:
    q: Cite os três exemplos de controles compartilhados no modelo de responsabilidade compartilhada da AWS.
    a: |-
      - Gerenciamento de patches: a AWS aplica patches na infraestrutura; o cliente, em seu SO convidado e aplicações
      - Gerenciamento de configurações: a AWS configura seus dispositivos; o cliente, seu SO, bancos de dados e aplicações
      - Conscientização e treinamento: cada um treina seus próprios funcionários
  shared-responsibility-008:
    q: Quem é responsável pela segurança física dos data centers da AWS?
    a: A AWS. A segurança física faz parte da segurança da nuvem.
  shared-responsibility-009:
    q: Quem configura as regras de grupo de segurança para uma instância do Amazon EC2?
    a: O cliente. Configurar o firewall fornecido pela AWS faz parte da segurança na nuvem.
  shared-responsibility-010:
    q: Migrar do Amazon EC2 para um serviço gerenciado como o Amazon RDS remove todas as responsabilidades de segurança do cliente?
    a: Não. A AWS assume os patches do SO e do mecanismo, mas o cliente ainda controla dados, acesso, configurações de rede e opções de criptografia.
  shared-responsibility-011:
    q: Como o modelo de responsabilidade compartilhada da AWS classifica a infraestrutura global composta por Regiões, Zonas de Disponibilidade e locais de borda?
    a: AWS, como parte da segurança da nuvem.
  shared-responsibility-012:
    q: No modelo de responsabilidade compartilhada da AWS, quem protege as instalações físicas que executam os serviços da AWS?
    a: A AWS é responsável pela segurança física de suas instalações como parte da segurança da nuvem.
  shared-responsibility-013:
    q: "Qual controle é de responsabilidade exclusiva do cliente: gerenciamento de patches, conscientização e treinamento ou proteção de serviços e comunicações (segurança de zona)?"
    a: Proteção de serviços e comunicações, também chamada de segurança de zona, que é específica do cliente. Gerenciamento de patches e conscientização e treinamento são controles compartilhados.
  shared-responsibility-014:
    q: O que acontece com um dispositivo de armazenamento da AWS que continha dados de clientes quando ele chega ao fim da vida útil?
    a: A AWS o descomissiona com seu processo de destruição de mídia. O descarte de mídia física faz parte da segurança da nuvem da AWS.
  shared-responsibility-025:
    q: Os clientes da AWS herdam apenas a segurança física da AWS?
    a: Não. Eles também herdam as práticas recomendadas de políticas, arquitetura e processos operacionais da AWS.
---
A AWS e o cliente compartilham a segurança e a conformidade. A AWS protege a nuvem em si: instalações, hardware, rede e o software do host que executa os serviços. O cliente protege o que constrói na nuvem. A parte do cliente aumenta ou diminui conforme os serviços escolhidos.

### Como funciona

1. **Segurança da nuvem (AWS):** segurança física dos data centers, hardware, rede, além do sistema operacional do host e da camada de virtualização.
2. **Segurança na nuvem (cliente):** dados, identidade e acesso, e a configuração de tudo o que o cliente controla.
3. **A linha se move com o serviço.** Quanto mais a AWS gerencia, menos o cliente precisa configurar e aplicar patches.

| Serviço | A AWS gerencia | O cliente gerencia |
|---|---|---|
| Amazon EC2 (IaaS) | Infraestrutura até o hipervisor | SO convidado e patches, software instalado, grupos de segurança, dados |
| Amazon RDS | Infraestrutura, patches do SO e do mecanismo de banco de dados | Dados, acesso, configurações de rede, opções de criptografia |
| AWS Lambda | Infraestrutura, SO e atualizações de runtime gerenciado | Código da função, permissões, dados |
| Amazon S3, Amazon DynamoDB | Infraestrutura, SO e plataforma | Dados e opções de criptografia, classificação, permissões do IAM |

Os controles de TI são divididos da mesma forma:

- **Herdados:** totalmente da AWS, como controles físicos e ambientais.
- **Compartilhados:** ambos os lados em sua própria camada. Exemplos incluem gerenciamento de patches, gerenciamento de configurações e conscientização e treinamento.
- **Específicos do cliente:** apenas o cliente, com base no que ele implanta.

### Dicas para a prova

- Se a questão mencionar data center, hardware ou segurança física, pense em AWS.
- Se a questão mencionar patches do SO convidado no Amazon EC2, grupos de segurança ou usuários do IAM, pense no cliente.
- Se a questão mencionar aplicação de patches no Amazon RDS ou no AWS Lambda, pense na AWS.
- Se a questão mencionar dados do cliente e quem pode acessá-los, pense no cliente, para qualquer serviço.

### Para lembrar

- AWS: SO do host, camada de virtualização e tudo abaixo disso.
- Cliente: dados, identidade e configuração, em todos os serviços.
- Controles compartilhados: gerenciamento de patches, gerenciamento de configurações, conscientização e treinamento.

> **Pegadinha:** Criptografar dados é uma decisão do cliente mesmo em serviços gerenciados. A AWS fornece as opções de criptografia; o cliente escolhe usá-las.
