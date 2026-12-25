---
source: 9e68cd2e124d
title: Registros alias e integridade do destino
facts:
  alias: Um alias retorna valores de um destino AWS compatível ou de outro registro do mesmo tipo na mesma zona hospedada.
  apex: Um alias pode existir no ápice da zona, o próprio nome da zona hospedada; um CNAME não pode.
  alias-ttl: Um alias para um recurso da AWS usa o TTL desse recurso; um alias para outro registro usa o TTL desse registro.
  alias-price: O Route 53 não cobra por consultas DNS de alias para recursos da AWS.
  inherit: O EvaluateTargetHealth faz com que um alias herde a integridade do destino referenciado.
  lb-health: Para que um ALB ou NLB seja considerado íntegro, cada grupo de destino associado que contenha destinos precisa ter pelo menos um destino íntegro.
  empty-group: Um grupo de destino associado sem destinos registrados é considerado não íntegro.
  no-lb-probes: Use a integridade do balanceador de carga com Evaluate Target Health em vez de sondas separadas do Route 53 nas instâncias registradas.
  both-health: Se um alias tiver sua própria verificação de integridade e Evaluate Target Health, ambas as condições de integridade deverão passar.
  accelerator-tcp: O Global Accelerator encerra conexões TCP de clientes em um local de borda da AWS e estabelece conexões TCP com os endpoints da aplicação.
  alias-targets: Os destinos de alias são APIs do API Gateway, endpoints de interface da VPC, CloudFront, App Runner, Elastic Beanstalk, Elastic Load Balancing, buckets de site do S3, OpenSearch Service, Global Accelerator ou outro registro na mesma zona; uma instância EC2 é acessada com um registro A apontando para seu Elastic IP.
cards:
  route53-012:
    q: O que o Evaluate Target Health usa para um alias do Route 53 apontando para um ALB ou NLB?
    a: A integridade dos grupos de destino do balanceador de carga. Cada grupo de destino precisa de um destino íntegro; um grupo vazio é considerado não íntegro. Sondas separadas do Route 53 nas instâncias registradas são desnecessárias.
  route53-013:
    q: Um domínio raiz precisa apontar para um ALB pelo Route 53. Qual registro deve ser usado?
    a: Um registro alias A, ou AAAA para uma resposta IPv6. Um CNAME não pode existir no ápice da zona. O destino da AWS fornece o TTL do alias. O Route 53 não cobra por consultas a aliases de recursos da AWS.
  route53-069:
    q: Um registro alias do Route 53 pode apontar para o nome DNS público de uma instância EC2?
    a: Não. Instâncias EC2 não são destinos de alias; use um registro A com o Elastic IP da instância.
---
Um alias do Route 53 aponta um nome DNS para um recurso compatível da AWS ou para um registro do mesmo tipo na mesma zona hospedada. Ele permite que um domínio raiz use um endpoint variável da AWS sem que você precise armazenar os endereços IP desse endpoint.

### Como funciona

1. Escolha o destino compatível e um tipo de registro adequado, como A para uma resposta IPv4 ou AAAA para uma resposta IPv6. O ápice da zona é o próprio nome da zona hospedada.
2. O Route 53 responde com os valores do destino. Ele usa o TTL do recurso da AWS ou o TTL do registro de destino no caso de um alias para outro registro.
3. Ative Evaluate Target Health quando a integridade herdada do destino atender ao requisito. Para um Application Load Balancer (ALB) ou Network Load Balancer (NLB), ele usa grupos de destino, as coleções de destinos atrás do balanceador de carga.
4. Se você também anexar uma verificação separada ao alias, ambas as condições de integridade deverão passar.

### Dicas para a prova

- Se a questão mencionar que o domínio raiz precisa apontar para um ALB, pense em um alias, porque um CNAME não pode existir no ápice da zona.
- Se a questão mencionar que um alias de ALB precisa de um sinal de integridade, pense em Evaluate Target Health, porque ele usa os grupos de destino do balanceador de carga.

### Para lembrar

- O Route 53 não cobra por consultas a aliases de recursos da AWS.
- Não é possível definir um TTL personalizado para um alias de um recurso da AWS.

> **Pegadinha:** Um alias não pode apontar diretamente para o nome DNS público de uma instância EC2. Escolha um destino compatível.
