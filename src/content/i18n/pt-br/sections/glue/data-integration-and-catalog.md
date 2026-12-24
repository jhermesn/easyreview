---
source: 3748b14f07e9
title: Integração e catálogo de dados
facts:
  purpose: O AWS Glue é um serviço serverless de integração de dados para descobrir, preparar, mover e integrar dados de várias fontes para analytics, machine learning e desenvolvimento de aplicações.
  catalog: Com o AWS Glue, você se conecta a mais de 70 fontes de dados e gerencia os dados em um catálogo de dados centralizado que o Amazon Athena, o Amazon EMR e o Amazon Redshift Spectrum podem consultar.
  etl: O AWS Glue permite criar, executar e monitorar visualmente pipelines de extract, transform and load (ETL) que carregam dados em data lakes.
  job-bookmarks: Os job bookmarks do Glue registram o que uma execução anterior de trabalho ETL já processou, para que reexecuções agendadas processem apenas dados novos em vez de reprocessar dados antigos.
  streaming-etl: Os trabalhos de ETL de streaming do AWS Glue rodam continuamente, leem do Kinesis Data Streams, Apache Kafka ou Amazon MSK e carregam os dados limpos no S3 ou em armazenamentos JDBC.
  studio: O AWS Glue Studio oferece uma interface visual para criar, executar e monitorar trabalhos ETL do Glue.
  crawler: Um crawler do Glue classifica os dados, infere seu esquema e cria ou atualiza tabelas de metadados no Data Catalog.
  format-conversion: Um trabalho ETL do AWS Glue pode converter dados CSV no Amazon S3 em arquivos Parquet no S3.
  workflow-event: Um evento do Amazon EventBridge para um novo objeto no S3 pode iniciar um workflow do AWS Glue cujo gatilho de evento inicia um trabalho.
  job-minimum: Trabalhos Spark do Glue têm uma duração mínima faturada que varia conforme a versão do Glue.
  emrfs-s3: O EMRFS permite que cargas de trabalho do Amazon EMR leiam e gravem arquivos no Amazon S3.
  emrfs-default: A partir do Amazon EMR 7.10.0, o S3A substituiu o EMRFS como o conector padrão do Amazon S3.
cards:
  glue-012:
    q: Por que um trabalho Spark do AWS Glue muito curto ainda pode gerar uma cobrança mínima?
    a: Trabalhos Spark do Glue têm uma duração mínima faturada que depende da versão do Glue.
  glue-013:
    q: Um crawler do AWS Glue analisa arquivos no Amazon S3 e infere seu esquema. Onde ele armazena as definições de tabela resultantes?
    a: No AWS Glue Data Catalog, como tabelas de metadados.
  glue-001:
    q: Uma empresa precisa de trabalhos ETL serverless para limpar dados de várias fontes e carregá-los em um data lake no S3. Qual serviço da AWS se encaixa?
    a: AWS Glue, um serviço serverless de integração de dados e ETL.
  glue-002:
    q: O que o AWS Glue Data Catalog ajuda uma equipe de analytics a fazer?
    a: Ele permite que a equipe gerencie dados em um catálogo centralizado que serviços de analytics podem consultar.
  glue-003:
    q: O AWS Glue exige o provisionamento de servidores para trabalhos ETL?
    a: Não. O AWS Glue é serverless.
  glue-006:
    q: O que o AWS Glue pode fazer para preparar dados para um data lake?
    a: O AWS Glue pode criar e executar pipelines de extract, transform and load (ETL) que carregam dados em data lakes.
  glue-007:
    q: Qual serviço da AWS ajuda a descobrir e preparar dados de várias fontes para machine learning?
    a: O AWS Glue é um serviço serverless de integração de dados para descobrir e preparar dados para machine learning e analytics.
  glue-008:
    q: Qual recurso do AWS Glue oferece uma interface visual para criar e monitorar trabalhos ETL?
    a: AWS Glue Studio.
  glue-009:
    q: Uma equipe de analytics quer descobrir o esquema de arquivos no S3 e catalogá-lo antes de transformar os arquivos. O que o AWS Glue deve usar?
    a: Um crawler descobre o formato e o esquema e atualiza o Data Catalog. Um trabalho ETL transforma os dados.
  glue-010:
    q: Uma equipe precisa converter arquivos CSV no Amazon S3 para Parquet. Qual componente do AWS Glue pode fazer a conversão?
    a: Um trabalho ETL do AWS Glue.
  glue-011:
    q: Uma empresa precisa limpar continuamente dados em streaming do Amazon Kinesis Data Streams e carregá-los no Amazon S3. O AWS Glue consegue fazer isso?
    a: Sim. Trabalhos de ETL de streaming do AWS Glue rodam continuamente, leem do Kinesis Data Streams e carregam os dados limpos no Amazon S3.
---
O AWS Glue prepara dados para analytics. Ele descobre dados em várias fontes, mantém um catálogo central deles e executa trabalhos ETL que limpam e movem os dados para um data lake, sem servidores para gerenciar.

### Como funciona

1. Conecte o Glue às fontes de dados; ele registra a estrutura delas no Data Catalog.
2. Crie pipelines ETL, visualmente ou em código, para transformar os dados e carregá-los em um data lake.
3. Consulte os dados catalogados com Amazon Athena, Amazon EMR ou Amazon Redshift Spectrum.

O AWS Glue Studio oferece uma interface visual para trabalhos. Um crawler classifica os dados e registra o esquema inferido no catálogo. Trabalhos ETL realizam transformações, incluindo conversão de CSV para Parquet. Um evento do EventBridge para um novo objeto no S3 pode iniciar um workflow e seu trabalho ETL.

O EMRFS dá ao Amazon EMR acesso a arquivos no S3. A partir do EMR 7.10.0, o S3A é o conector padrão do S3. O faturamento de trabalhos Spark do Glue tem uma duração mínima que varia por versão.

| Necessidade | Serviço |
|---|---|
| Preparar e catalogar (ETL) | AWS Glue |
| Consultar dados no S3 com SQL | Amazon Athena |
| Streaming em tempo real | Amazon Kinesis |
| Painéis e BI | Amazon Quick (QuickSight) |
| Data warehouse | Amazon Redshift |

### Dicas para a prova

- Se a questão mencionar ETL, catálogo de dados ou preparação de dados, pense em AWS Glue.
- Se a questão mencionar descobrir o esquema de um conjunto de dados no S3, pense em crawler do Glue, pois ele atualiza os metadados do catálogo.
- Se a questão mencionar converter CSV para Parquet, pense em trabalho ETL do Glue, pois o trabalho transforma os arquivos.
- Se a questão mencionar iniciar um trabalho do Glue na chegada de um objeto no S3, pense em EventBridge e um gatilho de evento de workflow, pois o evento pode iniciar o workflow.
- Se a questão falar que um trabalho Spark do Glue roda por pouco tempo, verifique a duração mínima de faturamento, pois ela depende da versão do Glue.

### Para lembrar

- Serverless; mais de 70 fontes de dados; Data Catalog central.

> **Pegadinha:** O Glue prepara e cataloga os dados; consultá-los com SQL é papel do Amazon Athena.
