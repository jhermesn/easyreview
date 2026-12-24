---
source: b1db2250e23d
title: Fundamentos do Macie
facts:
  sensitive-data: O Amazon Macie descobre dados confidenciais no Amazon S3 usando machine learning e correspondência de padrões, e avalia os buckets quanto a riscos de segurança e acesso.
  findings-eventbridge: O Amazon Macie publica automaticamente descobertas de políticas e dados confidenciais como eventos no Amazon EventBridge.
cards:
  macie-013:
    q: Qual serviço da AWS pode identificar dados confidenciais em objetos do Amazon S3?
    a: Amazon Macie.
  macie-014:
    q: Além de descobrir dados confidenciais no Amazon S3, o que mais o Amazon Macie avalia?
    a: Ele avalia buckets do S3 quanto a riscos de segurança e acesso, usando machine learning e correspondência de padrões para encontrar dados confidenciais.
---
O Amazon Macie encontra dados confidenciais, como informações pessoais, no Amazon S3 e sinaliza riscos de segurança em buckets.

### Como funciona

1. Ative o Macie.
2. Ele cria um inventário dos buckets do S3 e verifica sua segurança.
3. Ele descobre dados confidenciais nos objetos e relata as descobertas.

### Dicas para a prova

- Se a questão mencionar processar descobertas do Macie com outro serviço, pense em EventBridge, pois o Macie publica descobertas como eventos.
- Se a questão mencionar encontrar PII ou dados confidenciais no S3, pense em Macie.

### Para lembrar

- Funciona em dados do Amazon S3.

> **Pegadinha:** O Macie analisa dados no S3; ele não é um detector de ameaças para toda a conta (esse papel é do GuardDuty).
