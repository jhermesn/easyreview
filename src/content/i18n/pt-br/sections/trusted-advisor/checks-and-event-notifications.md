---
source: 5cbf4e4cef5d
title: Verificações e notificações de eventos
facts:
  basic: O Basic Support oferece todas as verificações de limites de serviço e verificações selecionadas de segurança e tolerância a falhas no console; atualizações automáticas de verificações não estão disponíveis.
  full: O Business Support+, o Enterprise Support e o Unified Operations oferecem acesso pelo console e pela Trusted Advisor API a todas as verificações.
  legacy: O Developer Support, o Business Support e o Enterprise On-Ramp serão descontinuados em 1º de janeiro de 2027, mas permanecem disponíveis na AWS GovCloud (US).
  api-legacy: Os planos Business, Enterprise On-Ramp ou Enterprise Support podem usar a Support API em Regiões sem um plano elegível atual ou antes da transição.
  eventbridge: Regras do EventBridge podem corresponder a alterações de status de verificações do Trusted Advisor e invocar destinos como Lambda ou SNS.
  event-region: Os eventos do Trusted Advisor são emitidos para o EventBridge em Leste dos EUA (Norte da Virgínia), e a entrega é por melhor esforço.
  event-status: Os status de itens de verificação no EventBridge são ERROR, INFO, OK e WARN.
  metrics: Quando as verificações são atualizadas, o Trusted Advisor publica métricas de resultados de verificação no CloudWatch; alarmes em Leste dos EUA (Norte da Virgínia) podem notificar um tópico SNS.
  email: O Trusted Advisor envia um resumo das verificações por e-mail uma vez por semana aos destinatários configurados.
  result: A operação DescribeTrustedAdvisorCheckResult retorna resultados de verificação, mas não gera resultados atualizados.
  api-endpoint: As operações do Trusted Advisor na Support API exigem o endpoint de Leste dos EUA (Norte da Virgínia).
  low-utilization: A verificação Low Utilization Amazon EC2 Instances identifica instâncias com baixo uso para revisão de custos.
  tags: O console permite filtrar os resultados das verificações por tag de recurso.
  ec2-tags-api: A API DescribeTags do EC2 pode recuperar tags filtradas por ID do recurso.
  scheduled-lambda: O EventBridge Scheduler pode invocar uma função Lambda em uma programação recorrente.
  sns-publish: As mensagens publicadas em um tópico SNS são entregues por tentativa aos seus endpoints assinantes.
  limit-80: As verificações de limites de serviço do Trusted Advisor ficam amarelas quando o uso atinge 80% de uma cota.
  check-severity: O Trusted Advisor usa verde para nenhum problema detectado, amarelo para investigação recomendada e vermelho para ação recomendada.
  check-categories: "O Trusted Advisor organiza suas recomendações em seis categorias: segurança, tolerância a falhas, otimização de custos, desempenho, excelência operacional e limites de serviço."
  security-restrict-ports: O Trusted Advisor recomenda substituir regras de entrada excessivamente amplas por acesso limitado aos endereços necessários.
  security-exposed-keys: Exclua chaves expostas prontamente e investigue atividades não autorizadas na conta.
  security-bucket-access: Restrinja permissões públicas desnecessárias do S3 e habilite o Block Public Access.
  kinesis-shards-quota: A verificação Kinesis shards per Region do Trusted Advisor busca uso acima de 80% da cota.
  quota-monitor: O Quota Monitor for AWS não está mais disponível.
  quota-monitor-retirement: A AWS indica o Service Quotas Automatic Management como alternativa ao Quota Monitor for AWS. O Automatic Management usa limites de alerta de 80% e 95% definidos pela AWS para cotas de recursos em um subconjunto de serviços.
cards:
  trusted-advisor-002:
    q: Atualizações automáticas de verificações do AWS Trusted Advisor estão disponíveis no Basic Support?
    a: Não. O Basic Support não inclui atualizações automáticas de verificações.
  trusted-advisor-003:
    q: Quais planos de suporte atuais oferecem todas as verificações do Trusted Advisor e acesso à API?
    a: Business Support+, Enterprise Support e Unified Operations.
  trusted-advisor-005:
    q: Um e-mail de resumo semanal do Trusted Advisor pode substituir uma notificação oportuna de evento de status de verificação?
    a: Não. O resumo integrado é semanal. Use uma regra do EventBridge para eventos de status de verificação, observando que a entrega é por melhor esforço.
  trusted-advisor-006:
    q: Como um alarme do CloudWatch pode notificar um tópico SNS sobre resultados de verificações do Trusted Advisor?
    a: Monitore a métrica publicada do Trusted Advisor com um alarme em Leste dos EUA (Norte da Virgínia) e configure uma ação de alarme para o SNS.
  trusted-advisor-009:
    q: Uma equipe quer investigar instâncias EC2 de baixo uso com o Trusted Advisor antes de reduzir custos. Qual verificação e filtro ajudam?
    a: Use Low Utilization Amazon EC2 Instances e filtre os resultados das verificações por tag de recurso.
  trusted-advisor-011:
    q: Como uma equipe pode executar uma notificação personalizada agendada de verificação do Trusted Advisor?
    a: Agende uma função Lambda para consultar os resultados das verificações pela Support API e publicar uma mensagem em um tópico SNS.
  trusted-advisor-012:
    q: Como a automação pode selecionar instâncias EC2 com baixa utilização e com tags a partir de eventos do Trusted Advisor?
    a: Roteie os eventos de verificação para o Lambda, recupere as tags do EC2 para o recurso e aplique a política de seleção da equipe antes de agir.
  trusted-advisor-020:
    q: Uma equipe de segurança está fazendo triagem dos resultados do AWS Trusted Advisor. O que significam os status verde, amarelo e vermelho?
    a: Verde significa nenhum problema detectado; amarelo recomenda investigação; vermelho recomenda ação.
  trusted-advisor-022:
    q: Uma equipe analisa recomendações do AWS Trusted Advisor e presume que suas categorias se limitam a custos, desempenho, segurança, tolerância a falhas e limites de serviço. Qual categoria está faltando?
    a: Excelência Operacional. O Trusted Advisor também recomenda melhorias para a operação do ambiente AWS.
  trusted-advisor-023:
    q: O Trusted Advisor sinaliza credenciais expostas. Qual resposta deve ser adotada?
    a: Excluir as chaves e investigar atividades não autorizadas.
  trusted-advisor-025:
    q: O Trusted Advisor sinaliza acesso público ao S3 e portas de entrada abertas. Quais alterações são adequadas?
    a: Restringir as permissões do bucket, habilitar o Block Public Access e restringir os endereços de origem de entrada.
diagrams:
  trusted-advisor-events:
    title: Notificação de status da verificação
    nodes:
      topic:
        label: Tópico SNS
    steps:
      - O Trusted Advisor emite um evento de verificação para o EventBridge em Leste dos EUA (Norte da Virgínia).
      - Uma regra correspondente envia o evento para um tópico SNS.
---
Os resultados das verificações do Trusted Advisor identificam recomendações em seis categorias. Analise seu status e configure e-mail semanal, eventos de status de verificação ou alarmes do CloudWatch para notificar as pessoas ou automações que atuarão sobre eles.

### Como funciona

1. Analise recomendações em todas as seis categorias: segurança, tolerância a falhas, otimização de custos, desempenho, excelência operacional e limites de serviço. Os resultados das verificações usam verde para nenhum problema detectado, amarelo para investigação recomendada e vermelho para ação recomendada. A verificação de baixa utilização do EC2 identifica instâncias para revisão de custos; o console permite filtrar resultados por tag de recurso.
2. Configure notificações: um e-mail de resumo semanal, uma regra do EventBridge para eventos de status de verificação ou um alarme de métrica do CloudWatch que envia para um tópico SNS.
3. Para notificações personalizadas agendadas, o EventBridge Scheduler pode invocar o Lambda para consultar resultados de verificações pela Support API e publicar no SNS.

| Achado de segurança | Resposta |
|---|---|
| Portas abertas | Restringir origens |
| Chaves expostas | Excluir; investigar uso |
| Bucket público | Restringir permissões; bloquear acesso público |

### Dicas para a prova

- Se a questão mencionar alertar antes que uma cota de recurso seja atingida sem executar sua própria stack de monitoramento, pense no Service Quotas Automatic Management, porque a AWS descontinuou o Quota Monitor for AWS.

- Se a questão mencionar monitorar o uso da cota de shards do Kinesis, pense na verificação Kinesis shards per Region do Trusted Advisor, porque ela verifica uso acima de 80%.

- Se a questão mencionar que uma equipe precisa de notificações personalizadas de status de verificação, pense no EventBridge em Leste dos EUA (Norte da Virgínia), porque o Trusted Advisor emite eventos lá. A entrega é por melhor esforço.
- Se a questão mencionar automatizar respostas de segurança, pense no EventBridge invocando o Lambda, porque eventos de verificação podem acionar código de remediação.
- Se a questão mencionar alertar sobre uma métrica de resultado de verificação, pense em um alarme do CloudWatch e SNS, porque o Trusted Advisor publica métricas quando as verificações são atualizadas.
- Se a questão mencionar notificar em uma programação, pense no EventBridge Scheduler invocando o Lambda para consultar resultados e publicar no SNS, porque a Support API expõe os resultados das verificações.
- Se a questão mencionar automatizar a seleção de instâncias EC2 de baixo uso por tag, pense em eventos de verificação roteados para o Lambda, porque a função pode recuperar tags de recursos e aplicar a política da equipe antes de agir.

### Para lembrar

- Verde: nenhum problema detectado. Amarelo: investigação recomendada. Vermelho: ação recomendada.

| Acesso | Verificações e ferramentas |
| --- | --- |
| Basic Support | Sem atualizações automáticas de verificações |
| Business Support+, Enterprise Support, Unified Operations | Todas as verificações no console e na Trusted Advisor API |

- O Business Support e o Enterprise On-Ramp serão descontinuados em janeiro de 2027, mas permanecem disponíveis na AWS GovCloud (US). A elegibilidade legada da Support API também se aplica antes da transição ou em Regiões sem um plano elegível atual.
- O e-mail semanal é um resumo, não um evento imediato. Eventos do EventBridge são por melhor esforço.
- Verificações de limites de serviço ficam amarelas em 80% de uma cota.

> **Pegadinha:** O e-mail de resumo semanal não é uma notificação oportuna de status de verificação. Use o EventBridge para eventos de status, mas lembre-se de que a entrega é por melhor esforço.
