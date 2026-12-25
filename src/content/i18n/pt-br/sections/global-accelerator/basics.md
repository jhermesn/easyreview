---
source: 94d2ff6e45e1
title: Conceitos básicos do Global Accelerator
facts:
  accelerators: O AWS Global Accelerator cria aceleradores que melhoram o desempenho de aplicações para usuários locais e globais.
  fixed-entry: O Global Accelerator fornece endereços IP estáticos que aceitam tráfego de clientes em um local de borda da AWS e o roteiam pela rede global da AWS até endpoints regionais.
  tcp-udp: Os listeners do Global Accelerator oferecem suporte a TCP e UDP, atendendo também a cargas de trabalho não HTTP.
  anycast: Os clientes alcançam os endereços IP estáticos do Global Accelerator em um local de borda da AWS próximo, pois a rede de borda anuncia esses endereços como anycast.
  pricing-parts: O Global Accelerator cobra uma taxa fixa por hora para cada acelerador mais um adicional por GB sobre as tarifas normais de transferência de dados.
  cloudfront-pricing: No modelo pay-as-you-go, o Amazon CloudFront cobra pela transferência de dados de saída de seus locais de borda e pelas solicitações HTTP ou HTTPS.
cards:
  global-accelerator-013:
    q: Como os endereços IP estáticos do AWS Global Accelerator direcionam clientes para um local de borda da AWS?
    a: A rede de borda os anuncia como endereços anycast, fazendo com que cada cliente entre na AWS por um local de borda próximo.
  global-accelerator-012:
    q: Quais usuários podem se beneficiar das melhorias de desempenho do AWS Global Accelerator?
    a: Tanto usuários locais quanto globais.
  global-accelerator-010:
    q: Quais protocolos os listeners do AWS Global Accelerator podem usar para cargas de trabalho não HTTP?
    a: TCP e UDP.
  global-accelerator-009:
    q: Uma aplicação global precisa de endereços IP fixos e de tráfego roteado pela rede global da AWS até endpoints regionais. Qual serviço se encaixa?
    a: O AWS Global Accelerator fornece endereços IP estáticos nos locais de borda da AWS e roteia o tráfego para endpoints regionais pela rede global da AWS.
  global-accelerator-014:
    q: Como diferem as cobranças do AWS Global Accelerator e do Amazon CloudFront no modelo pay-as-you-go?
    a: |-
      Global Accelerator: taxa fixa por hora e um adicional por GB.
      CloudFront: transferência de dados de saída e solicitações.
---
O AWS Global Accelerator direciona os usuários para a rede global da AWS perto deles para melhorar o desempenho da aplicação.

### Como funciona

1. Crie um acelerador.
2. Adicione endpoints da aplicação em uma ou mais Regiões.
3. Os usuários se conectam a um endpoint íntegro por meio de endereços IP estáticos anycast em um local de borda da AWS próximo.

### Dicas para a prova

- Se a questão mencionar melhorar o desempenho global da aplicação sem cache, pense em Global Accelerator.

### Para lembrar

- Aceleradores para usuários locais e globais.
- O Global Accelerator cobra por hora mesmo sem tráfego.

> **Pegadinha:** O Global Accelerator não faz cache de conteúdo; quem faz isso é o CloudFront.
