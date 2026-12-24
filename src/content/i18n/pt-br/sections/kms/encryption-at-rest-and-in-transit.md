---
source: 2ca2b0e5f60d
title: Criptografia em repouso e em trânsito
facts:
  at-rest: Dados em repouso são dados persistidos em armazenamento não volátil, como armazenamento em bloco, armazenamento de objetos, bancos de dados e arquivos; a criptografia e os controles de acesso reduzem o risco de acesso não autorizado.
  in-transit: Dados em trânsito são dados trafegando entre sistemas, dentro de uma carga de trabalho ou entre ela e seus usuários e serviços; protegê-los mantém a confidencialidade e a integridade.
  encryption: A criptografia torna os dados ilegíveis para qualquer pessoa que não tenha a chave.
  kms: O AWS Key Management Service (AWS KMS) cria e controla as chaves usadas para criptografar e assinar dados; as chaves do KMS são protegidas por HSMs validados pelo FIPS 140-3 Nível de Segurança 3 e nunca saem do AWS KMS sem criptografia.
  kms-integration: O AWS KMS se integra a outros serviços da AWS para criptografar dados em repouso ou em trânsito; usos comuns incluem criptografar volumes do Amazon EBS, buckets do Amazon S3 e bancos de dados do Amazon RDS.
  acm: O AWS Certificate Manager (ACM) cria, armazena e renova certificados SSL/TLS públicos e privados que protegem sites e aplicações na AWS.
  privatelink: O AWS PrivateLink fornece conectividade privada por meio de endpoints de VPC de interface. Para o AWS KMS, a comunicação permanece dentro da rede da AWS e as instâncias não precisam de endereços IP públicos.
  rds-at-create: A criptografia é escolhida quando uma instância de banco de dados do Amazon RDS é criada; para criptografar uma existente, crie uma nova instância por meio de uma restauração, uma implantação azul/verde ou uma réplica de leitura criptografada na mesma Região e promova-a.
  launch-wizard-sap: O AWS Launch Wizard for SAP oferece suporte a chaves do KMS gerenciadas pelo cliente para criptografia de volumes do EBS.
  key-control: Você controla a política, a rotação e a exclusão de uma chave do KMS gerenciada pelo cliente; uma chave de propriedade da AWS é gerenciada pelo serviço da AWS, e você não pode alterá-la nem auditá-la.
cards:
  kms-050:
    q: Como o AWS PrivateLink ajuda a proteger dados em trânsito entre uma VPC e os serviços da AWS?
    a: Ele mantém o tráfego na rede backbone da Amazon em vez de enviá-lo pela internet pública.
  kms-038:
    q: Qual é a diferença entre criptografia em repouso e criptografia em trânsito na AWS?
    a: |-
      - Em repouso: protege dados armazenados, como no Amazon S3, Amazon EBS ou em um banco de dados
      - Em trânsito: protege dados em movimento entre sistemas, geralmente com TLS
  kms-039:
    q: Qual serviço da AWS cria e controla as chaves usadas para criptografar dados em serviços como Amazon S3, Amazon EBS e Amazon RDS?
    a: AWS Key Management Service (AWS KMS). Suas chaves permanecem dentro de HSMs validados pelo FIPS 140-3 e nunca saem sem criptografia.
  kms-040:
    q: Um site na AWS precisa de um certificado TLS para HTTPS que seja renovado automaticamente. Qual serviço da AWS fornece isso?
    a: AWS Certificate Manager (ACM). Ele cria, armazena e renova certificados SSL/TLS, que criptografam dados em trânsito.
  kms-042:
    q: Por que criptografar dados armazenados na AWS é um dos benefícios da segurança na nuvem?
    a: Dados criptografados são ilegíveis sem a chave, portanto uma cópia roubada do armazenamento é inútil; os serviços da AWS tornam a criptografia uma configuração, gerenciada com o AWS KMS.
  kms-043:
    q: Qual serviço da AWS cria e controla chaves de criptografia que podem proteger um banco de dados do Amazon RDS?
    a: O AWS Key Management Service (AWS KMS) cria e controla as chaves e se integra à criptografia do Amazon RDS.
  kms-137:
    q: Uma equipe de IA precisa desabilitar e auditar a chave que protege seus dados de treinamento. Qual tipo de chave do AWS KMS se encaixa?
    a: |-
      Uma chave gerenciada pelo cliente.
      Chaves de propriedade da AWS são gratuitas e não exigem trabalho, mas o cliente não pode controlá-las nem auditá-las.
---
A criptografia protege os dados em dois estados. Dados em repouso ficam no armazenamento; dados em trânsito trafegam entre sistemas. Os serviços da AWS oferecem criptografia para ambos, e o cliente decide como usá-la. Dados em repouso · Dados em trânsito

### Como funciona

1. **Em repouso:** os serviços de armazenamento criptografam dados com chaves. O AWS KMS cria e controla essas chaves e se integra a serviços como Amazon S3, Amazon EBS e Amazon RDS.
2. **Em trânsito:** o TLS criptografa as conexões. O AWS Certificate Manager emite e renova os certificados TLS.
3. **Caminhos privados:** o AWS PrivateLink mantém o tráfego na rede da Amazon por meio de endpoints de VPC de interface. Uma aplicação pode usar um endpoint do AWS KMS sem atribuir endereços IP públicos às suas instâncias.

| Estado | Protege | Ferramentas AWS |
|---|---|---|
| Em repouso | Dados armazenados | Chaves AWS KMS, criptografia no servidor em S3, EBS, RDS |
| Em trânsito | Dados em movimento entre sistemas | TLS com certificados do ACM, AWS PrivateLink |

### Dicas para a prova

- Se a questão mencionar criptografar volumes do EBS em uma implantação do Launch Wizard for SAP com uma chave gerenciada pelo cliente, pense no AWS KMS, pois o Launch Wizard oferece suporte a essas chaves.
- Se a questão mencionar gerenciar as chaves que criptografam dados armazenados, pense no AWS KMS.
- Se a questão mencionar certificados HTTPS, pense no ACM.
- Se a questão mencionar proteger dados trafegando pela rede, pense em criptografia em trânsito (TLS).
- Se a questão mencionar criptografar uma instância RDS existente sem criptografia, pense em restauração, implantação azul/verde ou réplica de leitura criptografada na mesma Região promovida, pois a criptografia do RDS é definida na criação.

### Para lembrar

- Chaves do KMS nunca saem do AWS KMS sem criptografia.
- A criptografia do RDS é definida na criação; criptografe uma cópia do snapshot e restaure-a para criptografar uma instância existente sem criptografia.

> **Pegadinha:** Certificados TLS protegem dados em trânsito, não em repouso. Para dados armazenados, a resposta é criptografia do lado do servidor com chaves do AWS KMS.
