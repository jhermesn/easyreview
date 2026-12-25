---
source: c47c24b1bfb1
title: Buckets, objetos e durabilidade
facts:
  object-storage: O Amazon S3 é um serviço de armazenamento de objetos para armazenar e proteger qualquer quantidade de dados em usos como data lakes, sites, aplicações móveis, backup e restauração, arquivamento e análise de big data.
  object-bucket: No Amazon S3, um objeto é um arquivo e os metadados que o descrevem, e um bucket é um contêiner para objetos; cada objeto tem uma chave que o identifica de forma exclusiva dentro do bucket.
  region: Um bucket do S3 é criado em uma Região da AWS escolhida; seus objetos permanecem nessa Região, a menos que sejam explicitamente transferidos ou replicados para outro local.
  private: "Os recursos do S3 começam privados: o usuário-raiz da conta proprietária e as identidades do IAM nessa conta com as permissões necessárias podem acessá-los; qualquer outro acesso precisa ser concedido."
  durability: O Amazon S3 foi projetado para 99,999999999% (11 noves) de durabilidade, e o S3 Standard para 99,99% de disponibilidade.
  multi-az: As classes de armazenamento S3 Standard, S3 Intelligent-Tiering, S3 Standard-IA e S3 Glacier armazenam objetos de forma redundante em vários dispositivos distribuídos por pelo menos três Zonas de Disponibilidade em uma Região.
  versioning: O S3 Versioning mantém várias versões de um objeto no mesmo bucket, permitindo restaurar objetos excluídos ou sobrescritos acidentalmente.
  flat: Os nomes de objetos do S3 formam um espaço de chaves plano. Criar uma pasta no console do S3 adiciona um objeto vazio cuja chave é o nome da pasta seguido por /; os objetos exibidos dentro dela compartilham esse prefixo de chave.
  transfer-acceleration: O S3 Transfer Acceleration acelera transferências de longa distância para um bucket roteando-as pelos locais de borda do CloudFront.
  multipart: O multipart upload envia um objeto em partes independentes, em qualquer ordem e em paralelo, o que aumenta a taxa de transferência e permite repetir apenas as partes que falharam em uma rede instável.
  bpa-no-grant: As configurações do Block Public Access restringem permissões concedidas por políticas ou ACLs; remover um bloqueio não concede acesso público por si só.
  multi-destination: Um bucket de origem pode replicar para um único bucket de destino ou para vários buckets de destino, na mesma Região ou em Regiões diferentes.
  simple-delete-marker: Excluir sem um ID de versão em um bucket do S3 com versionamento habilitado cria um marcador de exclusão em vez de excluir o objeto permanentemente.
  deny-delete: Uma política de bucket do S3 pode negar explicitamente permissões de exclusão de objetos.
  object-lock: O S3 Object Lock protege versões de objetos contra exclusão ou sobrescrita por um período de retenção.
  event-notifications: O S3 Event Notifications envia mensagens quando eventos configurados no bucket ocorrem.
  empty-before-delete: Um bucket de uso geral do S3 deve ser esvaziado antes da exclusão; em um bucket com versionamento, remova também todas as versões de objetos.
  policy-types: O acesso ao S3 pode vir de uma política de bucket (uma política baseada em recurso em JSON anexada ao bucket) ou de uma política do IAM baseada em identidade anexada a um usuário, grupo ou perfil.
  bucket-policy-effect: Uma política de bucket pode permitir ou negar solicitações a um bucket e a seus objetos, por exemplo, por solicitante ou por ação.
  bpa-levels: O S3 Block Public Access pode ser configurado para um bucket, uma conta inteira e outros níveis, limitando o acesso público que políticas ou ACLs permitiriam.
  block-for-low-latency: O armazenamento em blocos oferece a uma instância de computação E/S rápida e consistente com baixa latência.
cards:
  s3-112:
    q: Que tipo de armazenamento é o Amazon S3 e quais são seus dois blocos principais?
    a: Armazenamento de objetos. Os dados são armazenados como objetos (um arquivo mais metadados, identificados por uma chave) dentro de buckets.
  s3-113:
    q: Para qual durabilidade o Amazon S3 foi projetado?
    a: 99,999999999% (11 noves).
  s3-114:
    q: Como o Amazon S3 Standard protege objetos contra a perda de um data center?
    a: Ele armazena objetos de forma redundante em três ou mais Zonas de Disponibilidade dentro da Região.
  s3-115:
    q: Um novo bucket do Amazon S3 é criado sem nenhuma política. Qualquer pessoa na internet consegue ler seus objetos?
    a: Não. Buckets e objetos são privados até que o acesso seja concedido explicitamente.
  s3-116:
    q: Quais casos de uso se encaixam no armazenamento de objetos do Amazon S3?
    a: Data lakes, sites estáticos, conteúdo de aplicações móveis, backup e restauração, arquivamento e análise de big data.
  s3-117:
    q: Como uma empresa pode recuperar um objeto do Amazon S3 que alguém sobrescreveu por engano?
    a: Habilitar o S3 Versioning. Ele mantém versões anteriores no bucket, permitindo restaurar a versão antiga.
  s3-126:
    q: Usuários no mundo todo fazem upload de arquivos grandes para um bucket do Amazon S3 e os uploads estão lentos. Qual recurso do S3 os acelera?
    a: O S3 Transfer Acceleration, que roteia os uploads pelos locais de borda do CloudFront.
  s3-127:
    q: O Amazon S3 armazena objetos em uma hierarquia de pastas como um sistema de arquivos?
    a: Não. O S3 usa chaves de objeto planas. Uma pasta no console é um prefixo de chave compartilhado; criar uma adiciona um objeto de zero byte cuja chave termina em /.
  s3-136:
    q: Um upload de 3 GB para o Amazon S3 em uma rede instável continua reiniciando do zero. O que o cliente deve usar?
    a: Multipart upload, para que apenas as partes com falha sejam enviadas novamente.
  s3-195:
    q: Um bucket do Amazon S3 tem o Block Public Access desativado, mas nenhuma política ou ACL concede leitura pública. Desativar o bloqueio torna seus objetos públicos?
    a: Não. Leituras públicas ainda exigem uma política ou ACL aplicável que conceda esse acesso.
  s3-111:
    q: Objetos gravados em um bucket do S3 devem aparecer automaticamente em buckets de outras três Regiões. O que oferece isso sem código personalizado de cópia?
    a: O S3 Replication do bucket de origem para cada bucket de destino. Uma origem pode replicar para vários buckets de destino entre Regiões.
  s3-216:
    q: O que uma solicitação de exclusão no Amazon S3 sem ID de versão faz em um bucket com versionamento habilitado?
    a: Ela cria um marcador de exclusão; a versão anterior do objeto permanece.
  s3-217:
    q: Como uma política de bucket do Amazon S3 pode impedir a exclusão de objetos?
    a: Negar explicitamente as permissões de exclusão aplicáveis.
  s3-218:
    q: Qual recurso do Amazon S3 protege versões de objetos contra exclusão ou sobrescrita por um período de retenção?
    a: S3 Object Lock.
  s3-219:
    q: Como um bucket do Amazon S3 pode notificar outro serviço quando um evento configurado ocorre?
    a: Usar o S3 Event Notifications.
  s3-317:
    q: Uma aplicação do Amazon S3 faz upload de um objeto para um bucket em uma Região da AWS. O S3 move esse objeto automaticamente para outras Regiões?
    a: Não. Os objetos permanecem na Região escolhida, a menos que sejam explicitamente transferidos ou replicados para outra Região.
  s3-343:
    q: Quem tem acesso padrão a um recurso privado do Amazon S3 em sua conta proprietária?
    a: O usuário-raiz da conta e identidades do IAM com as permissões necessárias. Qualquer outro acesso deve ser concedido explicitamente.
  s3-426:
    q: Quais dois tipos de política podem conceder acesso a um bucket do Amazon S3?
    a: Uma política de bucket, anexada ao bucket, e uma política do IAM, anexada a um usuário, grupo ou perfil.
  s3-427:
    q: Em quais níveis o S3 Block Public Access pode ser ativado?
    a: |-
      Para um bucket ou para uma conta inteira.
      Ele limita o acesso público mesmo quando uma política ou ACL o permitiria.
  s3-428:
    q: Qual tipo de armazenamento da AWS é ideal para dados que uma aplicação altera o tempo todo e precisa ler com latência muito baixa?
    a: |-
      Armazenamento em blocos, como o Amazon EBS.
      O Amazon S3 armazena objetos inteiros e é mais adequado para arquivos, backups e data lakes.
---
O Amazon S3 armazena dados como objetos em buckets. Ele foi projetado para qualquer quantidade de dados com durabilidade muito alta, sendo o local padrão na AWS para arquivos, backups, data lakes e conteúdo de sites estáticos.

### Como funciona

1. Crie um bucket em uma Região. Os objetos permanecem lá, a menos que você os transfira ou replique explicitamente para outra Região.
2. Faça upload de objetos. Cada um é um arquivo mais metadados, identificado por uma chave. Pastas no console agrupam prefixos de chave compartilhados; criar uma pasta adiciona um objeto de zero byte com chave terminada em `/`.
3. O S3 armazena cada objeto em pelo menos três Zonas de Disponibilidade na maioria das classes de armazenamento.
4. Conceda acesso explicitamente com políticas; tudo começa privado.

| Tipo de armazenamento | Exemplo na AWS | Armazena |
|---|---|---|
| Objetos | Amazon S3 | Arquivos e metadados, acessados via HTTP por chave |
| Blocos | Amazon EBS, instance store | Volumes anexados a uma instância |
| Arquivos | Amazon EFS, Amazon FSx | Sistemas de arquivos compartilhados montados por uma rede |

Esvazie um bucket de uso geral antes de excluí-lo. Em um bucket com versionamento, isso inclui remover todas as versões de objetos.

### Dicas para a prova

- Se a questão mencionar que o S3 rejeita a exclusão do bucket porque restam objetos, pense em esvaziar o bucket, pois a exclusão exige um bucket vazio.
- Se a questão mencionar reagir a eventos do bucket, pense em S3 Event Notifications, pois o S3 envia mensagens para eventos configurados.
- Se a questão mencionar reter uma versão de objeto contra exclusão ou sobrescrita, pense em S3 Object Lock, pois ele impõe retenção.
- Se a questão mencionar impedir a exclusão de objetos, pense em uma negação explícita na política de bucket do S3, pois ela restringe permissões de exclusão.
- Se a questão mencionar excluir um objeto do S3 sem um ID de versão, pense em marcador de exclusão, pois o versionamento preserva a versão anterior.
- Se a questão mencionar armazenar arquivos ilimitados, backups ou conteúdo web estático, pense no Amazon S3.
- Se a questão mencionar a maior durabilidade, pense nos 11 noves do S3.

### Para lembrar

- Os recursos do S3 começam privados; identidades do IAM ainda precisam de permissão, mesmo na conta proprietária.
- Durabilidade: 99,999999999%. Disponibilidade do S3 Standard: 99,99%.
- Objetos ficam em buckets; buckets ficam em uma Região.

> **Pegadinha:** O S3 não é um disco que você monta em uma instância. Para um volume de inicialização ou banco de dados, use armazenamento em blocos (Amazon EBS); para um sistema de arquivos compartilhado, use Amazon EFS ou Amazon FSx.
