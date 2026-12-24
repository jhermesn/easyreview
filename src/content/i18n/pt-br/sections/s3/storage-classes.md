---
source: a1b1940f7025
title: Classes de armazenamento
facts:
  standard: O S3 Standard é o padrão do bucket, salvo configuração em contrário, para dados acessados com frequência (mais de uma vez por mês), com acesso em milissegundos, sem duração mínima de armazenamento e disponibilidade projetada de 99,99%.
  intelligent-tiering: O S3 Intelligent-Tiering é indicado para dados com padrões de acesso desconhecidos, variáveis ou imprevisíveis; cobra taxas de monitoramento e automação por objeto, mas não cobra taxas de recuperação.
  standard-ia: O S3 Standard-IA é para dados de longa duração acessados com pouca frequência (cerca de uma vez por mês), com acesso em milissegundos, duração mínima de armazenamento de 30 dias e taxas de recuperação por GB.
  one-zone-ia: O S3 One Zone-IA armazena dados em uma única Zona de Disponibilidade para dados recriáveis acessados com pouca frequência; tem duração mínima de 30 dias e não é resiliente à perda dessa AZ.
  express: O S3 Express One Zone oferece acesso em milissegundos de um dígito para aplicações sensíveis à latência em uma Zona de Disponibilidade à sua escolha.
  glacier-ir: O S3 Glacier Instant Retrieval é para dados de arquivamento acessados cerca de uma vez por trimestre que precisam de acesso em milissegundos, com duração mínima de armazenamento de 90 dias.
  glacier-flexible: O S3 Glacier Flexible Retrieval é para arquivos acessados cerca de uma vez por ano, com recuperação em minutos a horas, duração mínima de 90 dias e objetos restaurados antes do acesso.
  deep-archive: O S3 Glacier Deep Archive é para arquivos acessados menos de uma vez por ano, com recuperação em horas e duração mínima de armazenamento de 180 dias; é a classe de menor custo.
  same-durability: Todas essas classes de armazenamento são projetadas para 99,999999999% de durabilidade.
  lowest-cost: O Amazon S3 arquiva dados com os menores custos no S3 Glacier Instant Retrieval, S3 Glacier Flexible Retrieval e S3 Glacier Deep Archive.
  availability: "As classes de armazenamento do S3 são projetadas para diferentes níveis de disponibilidade: S3 Standard 99,99%, Standard-IA, Intelligent-Tiering e Glacier Instant Retrieval 99,9%, e One Zone-IA 99,5%."
  express-directory: O S3 Express One Zone armazena objetos em buckets de diretório em uma Zona de Disponibilidade à sua escolha, permitindo colocalizar a computação nessa zona com o armazenamento para obter a menor latência.
  storage-class-analysis: O S3 Storage Class Analysis observa padrões de acesso para ajudar a decidir quando mover dados para STANDARD_IA; os primeiros dados aparecem no console após 24 a 48 horas, o resultado geralmente requer 30 dias ou mais de observação e a exportação diária para um bucket é opcional.
  upload-class: O upload de um objeto no S3 pode especificar a classe de armazenamento; se omitida, um bucket de uso geral usa sua classe de armazenamento padrão, que é o S3 Standard, salvo configuração em contrário.
  one-zone-retrieval: O S3 One Zone-IA cobra uma taxa por GB pela recuperação de dados.
  standard-retrieval: O S3 Standard não cobra taxa por GB pela recuperação de dados.
  storage-billing: As cobranças de armazenamento do S3 dependem do tamanho do objeto, do tempo armazenado e da classe de armazenamento.
  deep-retrieval-cost: As cobranças de recuperação do S3 Glacier Deep Archive dependem do tier de recuperação selecionado.
  deep-retrieval-time: No S3 Glacier Deep Archive, recuperações Standard normalmente terminam em até 12 horas e recuperações Bulk normalmente terminam em até 48 horas.
  ia-storage-rates: O S3 Standard-IA e o S3 One Zone-IA têm tarifas de armazenamento diferentes.
  bulk-free: Recuperações Bulk são gratuitas para objetos no S3 Glacier Flexible Retrieval.
cards:
  s3-118:
    q: Os dados de uma empresa são acessados em padrões imprevisíveis. Qual classe de armazenamento do Amazon S3 os move entre tiers automaticamente sem taxas de recuperação?
    a: S3 Intelligent-Tiering.
  s3-119:
    q: Relatórios mensais são lidos cerca de uma vez por mês, mas precisam abrir em milissegundos. Qual classe de armazenamento do Amazon S3 atende com custo menor que o S3 Standard?
    a: S3 Standard-IA, com duração mínima de 30 dias e taxas de recuperação por GB.
  s3-120:
    q: Uma empresa precisa manter arquivos de conformidade por 10 anos e os lê menos de uma vez por ano; recuperação em horas é aceitável. Qual classe de armazenamento do Amazon S3 é mais barata?
    a: S3 Glacier Deep Archive, com recuperação em horas e duração mínima de 180 dias.
  s3-121:
    q: Imagens médicas raramente são lidas, mas quando necessárias precisam abrir em milissegundos. Qual classe de arquivamento do Amazon S3 se aplica?
    a: S3 Glacier Instant Retrieval, para dados acessados cerca de uma vez por trimestre com acesso em milissegundos.
  s3-122:
    q: Uma empresa armazena miniaturas que pode gerar novamente a partir dos originais. Qual classe de armazenamento do Amazon S3 é mais barata para acesso pouco frequente?
    a: S3 One Zone-IA. Ela mantém os dados em uma única AZ, o que é aceitável para dados recriáveis.
  s3-123:
    q: O S3 One Zone-IA é tão resiliente quanto o S3 Standard-IA?
    a: Não. O One Zone-IA mantém os dados em uma única AZ e não é resiliente à perda dessa AZ; o Standard-IA usa pelo menos três AZs.
  s3-124:
    q: Como o Amazon S3 Standard e o S3 Standard-IA diferem nos padrões de acesso previstos?
    a: O S3 Standard é para dados acessados com frequência. O S3 Standard-IA é para dados de longa duração acessados com pouca frequência e cobra taxas de recuperação.
  s3-125:
    q: O que uma empresa deve considerar antes de usar o Amazon S3 One Zone-IA para dados acessados com pouca frequência?
    a: O S3 One Zone-IA armazena dados em uma única Zona de Disponibilidade e não é resiliente à sua perda. É adequado para dados que podem ser recriados.
  s3-161:
    q: Qual classe de armazenamento do Amazon S3 é indicada para uma aplicação sensível à latência que precisa de acesso rápido aos objetos?
    a: O S3 Express One Zone oferece acesso em milissegundos de um dígito dentro de uma Zona de Disponibilidade.
  s3-162:
    q: Qual classe de armazenamento do Amazon S3 é indicada para dados com padrões de acesso imprevisíveis?
    a: O S3 Intelligent-Tiering foi projetado para padrões de acesso desconhecidos ou variáveis. Cobra taxas de monitoramento e automação, mas não cobra taxas de recuperação.
  s3-207:
    q: Um upload no Amazon S3 pode escolher a classe de armazenamento do novo objeto?
    a: Sim. Especifique a classe de armazenamento durante o upload.
  s3-209:
    q: O Amazon S3 One Zone-IA cobra pela recuperação de dados?
    a: Sim. Aplica-se uma taxa de recuperação por GB.
  s3-210:
    q: O Amazon S3 Standard cobra uma taxa por GB pela recuperação de dados?
    a: Não. Cobranças por solicitação ainda podem se aplicar.
  s3-211:
    q: O que afeta a cobrança de recuperação de um objeto no Amazon S3 Glacier Deep Archive?
    a: O tier de recuperação selecionado, como Standard ou Bulk.
  s3-212:
    q: Além do tamanho do objeto e do tempo de armazenamento, qual configuração do objeto afeta as cobranças de armazenamento do Amazon S3?
    a: A classe de armazenamento.
---
As classes de armazenamento do Amazon S3 equilibram velocidade e frequência de acesso com preço. Todas são projetadas para os mesmos 11 noves de durabilidade; diferem em disponibilidade, tempo de recuperação, taxas de recuperação e duração mínima de armazenamento.

### Como funciona

1. Escolha uma classe por objeto, conforme a frequência e a velocidade de leitura. Um upload sem classe explícita usa o padrão do bucket, que é o S3 Standard, salvo configuração em contrário.
2. Quanto menos frequente a leitura, mais barato o armazenamento, com adição de taxas de recuperação e durações mínimas.
3. Regras de ciclo de vida podem mover objetos para classes mais baratas conforme envelhecem.

| Classe | Padrão de acesso | Recuperação | Duração mínima | AZs |
|---|---|---|---|---|
| S3 Standard | Frequente | Milissegundos | Nenhuma | 3 ou mais |
| S3 Intelligent-Tiering | Desconhecido ou variável | Milissegundos; sem taxa de recuperação | Nenhuma | 3 ou mais |
| S3 Express One Zone | Sensível à latência | Milissegundos de um dígito | Nenhuma | 1 |
| S3 Standard-IA | Cerca de uma vez por mês | Milissegundos | 30 dias | 3 ou mais |
| S3 One Zone-IA | Uma vez por mês, recriável | Milissegundos | 30 dias | 1 |
| S3 Glacier Instant Retrieval | Cerca de uma vez por trimestre | Milissegundos | 90 dias | 3 ou mais |
| S3 Glacier Flexible Retrieval | Cerca de uma vez por ano | Minutos a horas | 90 dias | 3 ou mais |
| S3 Glacier Deep Archive | Menos de uma vez por ano | Horas | 180 dias | 3 ou mais |

### Dicas para a prova

- Se a questão mencionar comparar custos de armazenamento entre S3 Standard-IA e One Zone-IA, pense em tarifas diferentes, pois seus preços de armazenamento diferem.
- Se a questão mencionar escolher um tier de restauração do Deep Archive, pense em Standard para restauração típica de 12 horas ou Bulk para restauração típica de 48 horas.
- Se a questão mencionar comparar custos de restauração do S3 Glacier Deep Archive, pense em tier de recuperação, pois Standard e Bulk têm tarifas diferentes.
- Se a questão mencionar estimar cobranças de armazenamento do S3, pense em tamanho, tempo armazenado e classe, pois cada um afeta o faturamento de armazenamento.
- Se a questão mencionar leituras frequentes sem taxas de recuperação de dados, pense em S3 Standard, pois não há cobrança por GB na recuperação.
- Se a questão mencionar ler objetos do S3 One Zone-IA, pense em taxas de recuperação, pois as leituras geram cobrança por GB na recuperação.
- Se a questão mencionar escolher uma classe de armazenamento para um novo objeto no S3, pense em especificar durante o upload, pois a classe pode ser selecionada na criação.
- Se a questão mencionar acesso desconhecido ou variável, pense em Intelligent-Tiering.
- Se a questão mencionar acesso raro, mas com necessidade de acesso imediato, pense em Standard-IA ou Glacier Instant Retrieval.
- Se a questão mencionar arquivamento de longo prazo, mais barato, com horas aceitáveis, pense em Glacier Deep Archive.
- Se a questão mencionar dados recriáveis com menor custo, pense em One Zone-IA.

### Para lembrar

- Todas as classes: 11 noves de durabilidade.
- Durações mínimas: Standard-IA e One Zone-IA 30 dias, Glacier IR e Flexible 90 dias, Deep Archive 180 dias.
- Disponibilidade: Standard 99,99%, Standard-IA e Intelligent-Tiering 99,9%, One Zone-IA 99,5%.
- Recuperações gratuitas: Bulk no Glacier Flexible Retrieval, Standard e Bulk no Intelligent-Tiering.

> **Pegadinha:** Classes mais baratas nem sempre resultam no menor custo total. Dados lidos com frequência no Standard-IA ou Glacier pagam taxas de recuperação que podem superar a economia no armazenamento.
