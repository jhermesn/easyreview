---
source: 2a05fc253b77
title: Roteamento para endpoints regionais
facts:
  addresses: Um acelerador IPv4 possui dois endereços IPv4 estáticos; um acelerador dual-stack possui dois endereços IPv4 e dois IPv6.
  lifecycle: O Global Accelerator mantém seus endereços IP estáticos enquanto o acelerador existir, inclusive quando desabilitado, mas os libera quando ele é excluído.
  standard-endpoints: Os endpoints de um acelerador padrão incluem Network Load Balancers regionais, Application Load Balancers, instâncias EC2 e endereços Elastic IP.
  listener: Um listener processa conexões de entrada dos clientes usando os protocolos e as portas configurados.
  endpoint-group: Um grupo de endpoints de um acelerador padrão contém endpoints em uma Região da AWS e é associado a um listener.
  selection: Um acelerador padrão seleciona endpoints regionais com base em fatores como localização do cliente, integridade do endpoint e pesos configurados.
  tcp: O Global Accelerator encerra as conexões TCP dos clientes nos locais de borda da AWS e estabelece novas conexões TCP com os endpoints.
  failover: Quando um acelerador padrão detecta que um endpoint ativo não está íntegro, ele direciona as novas conexões para outro endpoint disponível.
  all-unhealthy: Se um acelerador padrão não tiver endpoints íntegros, o Global Accelerator roteará as solicitações para todos os endpoints.
  dial: Um traffic dial (seletor de tráfego) limita o percentual de tráfego já direcionado a um grupo de endpoints específico, e não o percentual de todo o tráfego do listener.
  weight: Os pesos de endpoint determinam a proporção de tráfego enviada a endpoints individuais dentro de um grupo; o peso padrão é 128.
  route53: Um registro alias do Route 53 pode rotear um domínio personalizado para um acelerador do Global Accelerator.
  custom: Um acelerador de roteamento personalizado (custom routing) mapeia um cliente para uma instância EC2 e uma porta específicas em uma sub-rede da VPC e não usa verificações de integridade nem failover.
  timeouts: Os tempos limite de ociosidade do Global Accelerator são de 340 segundos para TCP e 30 segundos para UDP; eles não podem ser personalizados.
  existing-connections: As conexões existentes permanecem direcionadas ao seu endpoint até o tempo limite de ociosidade, mesmo que o endpoint perca a integridade ou seja removido.
  client-affinity: Definir a afinidade de cliente como Source IP faz com que um acelerador padrão envie todas as conexões do mesmo IP de cliente para o mesmo endpoint, ideal para aplicações com estado (stateful); o padrão None aplica hash na 5-tupla.
cards:
  global-accelerator-001:
    q: Quais tipos de endpoints regionais um AWS Global Accelerator padrão pode usar?
    a: Network Load Balancers, Application Load Balancers, instâncias EC2 e endereços Elastic IP.
  global-accelerator-002:
    q: Como um nome de domínio do Route 53 pode apontar para o AWS Global Accelerator?
    a: Crie um registro alias do Route 53 apontando para o acelerador.
  global-accelerator-003:
    q: Um traffic dial de 50% no Global Accelerator envia exatamente metade de todo o tráfego do listener para esse grupo de endpoints?
    a: Não. Ele se aplica apenas ao tráfego já direcionado para esse grupo, e não a todo o tráfego do listener.
  global-accelerator-004:
    q: Uma equipe quer alterar a divisão de tráfego entre endpoints dentro de um mesmo grupo de endpoints do Global Accelerator. O que ela deve ajustar?
    a: Ajustar os pesos dos endpoints. Os traffic dials limitam o tráfego enviado ao grupo.
  global-accelerator-005:
    q: O que acontece quando um Global Accelerator padrão não tem endpoints íntegros?
    a: Ele roteia as solicitações para todos os endpoints.
  global-accelerator-006:
    q: Um jogo precisa que o Global Accelerator envie um jogador para uma instância EC2 e uma porta específicas. Qual tipo de acelerador atende?
    a: Um acelerador de roteamento personalizado (custom routing). Ele não oferece failover baseado em verificações de integridade.
  global-accelerator-007:
    q: O que acontece com os endereços IP estáticos do Global Accelerator quando um acelerador é desabilitado ou excluído?
    a: Desabilitar mantém os endereços; excluir o acelerador os libera.
  global-accelerator-008:
    q: Uma conexão existente do Global Accelerator muda imediatamente quando seu endpoint perde a integridade?
    a: Não. Conexões existentes permanecem direcionadas a esse endpoint até o tempo limite de ociosidade; novas conexões podem usar outro endpoint disponível.
  global-accelerator-011:
    q: Um servidor de jogo stateful atrás do Global Accelerator precisa manter cada jogador no mesmo endpoint. Qual configuração faz isso?
    a: Afinidade de cliente definida como Source IP no listener.
diagrams:
  accelerator-regional-routing:
    title: Roteamento de acelerador padrão
    nodes:
      client:
        label: Cliente
      alb:
        sub: Região A
      nlb:
        sub: Região B
    steps:
      - O cliente se conecta a um IP estático do acelerador na borda da AWS.
      - O acelerador padrão pode rotear para um Application Load Balancer regional íntegro.
      - Ele pode rotear novas conexões para outro endpoint disponível, como um Network Load Balancer.
---
O roteamento para endpoints regionais se baseia no AWS Global Accelerator. Um acelerador padrão seleciona endpoints usando localização, integridade e pesos configurados.

### Como funciona

1. Crie um acelerador padrão e configure um listener, que aceita conexões nos protocolos e portas especificados. Um acelerador IPv4 recebe dois endereços IPv4 estáticos.
2. Associe o listener a grupos de endpoints. Cada grupo contém endpoints em uma Região, como um Application Load Balancer (ALB) ou Network Load Balancer (NLB).
3. Os clientes se conectam a um IP estático na borda da AWS. Para TCP, o Global Accelerator encerra a conexão do cliente nesse ponto e abre uma conexão com o endpoint regional.
4. O Global Accelerator seleciona um endpoint usando localização do cliente, integridade e pesos configurados. Quando um endpoint ativo perde a integridade, novas conexões vão para outro endpoint disponível.
5. Use um traffic dial, um limite percentual, para restringir o tráfego já direcionado a um grupo. Use pesos de endpoint, valores relativos, para distribuir o tráfego dentro de um grupo. Um registro alias do Route 53 pode apontar um domínio personalizado para o acelerador.

### Dicas para a prova

- Se a questão mencionar que um hostname deve resolver para o acelerador, pense em registro alias do Route 53, pois ele pode apontar para um acelerador.
- Se a questão mencionar reduzir o tráfego para uma Região durante uma implantação (rollout), pense em traffic dial, pois ele limita o tráfego direcionado àquele grupo de endpoints.
- Se a questão mencionar dividir o tráfego entre endpoints em uma Região, pense em pesos de endpoint, pois eles controlam as proporções relativas dentro de um grupo.
- Se a questão mencionar rotear um jogador para um servidor e uma porta específicos, pense em custom routing, pois ele mapeia o cliente para um destino EC2 específico.

### Para lembrar

- Um acelerador dual-stack possui dois endereços IPv4 e dois IPv6.
- O peso padrão de um endpoint é 128.
- O tempo limite de ociosidade do TCP é de 340 segundos; o do UDP é de 30 segundos.
- Desabilitar um acelerador mantém seus IPs estáticos; excluí-lo os libera.
- O roteamento personalizado (custom routing) não usa verificações de integridade nem failover.

> **Pegadinha:** Um traffic dial de 50% não significa 50% de todo o tráfego do listener. Ele se aplica apenas ao tráfego já direcionado àquele grupo de endpoints.

> **Pegadinha:** Se todos os endpoints de um acelerador padrão estiverem sem integridade, o Global Accelerator roteará as solicitações para todos os endpoints. Conexões existentes também permanecem no mesmo endpoint até o tempo limite de ociosidade.
