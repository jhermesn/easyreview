---
source: 0af4ddebb67a
title: Linhagem de dados, ISO/IEC 42001, riscos de alucinação e a matriz de escopo de GenAI
facts:
  lineage: A linhagem de dados rastreia a origem dos dados e como eles foram transformados, permitindo que as equipes acompanhem qualquer elemento até sua origem, executem novamente fluxos de trabalho e comprovem conformidade em auditorias.
  iso42001: A ISO/IEC 42001 é uma norma internacional para estabelecer, implementar, manter e aprimorar um Sistema de Gestão de Inteligência Artificial (AIMS).
  cause: As alucinações decorrem em parte da natureza probabilística dos LLMs e em parte da falta de dados; um modelo sem fatos para embasar uma resposta pode inventar uma.
  risk: Uma alucinação, resposta confiante porém incorreta ou inventada, pode levar a decisões ruins, perdas financeiras ou violações de conformidade, tornando-se uma preocupação de confiabilidade e reputação para as empresas.
  matrix: A Generative AI Security Scoping Matrix classifica as cargas de trabalho de IA generativa em cinco escopos, conforme o grau de propriedade sobre o modelo e os dados, para definir quais controles de segurança se aplicam.
  disciplines: "A matriz de escopo define cinco disciplinas de segurança: governança e conformidade, jurídico e privacidade, gerenciamento de riscos, controles e resiliência."
  scopes: O escopo 1 é uma aplicação pública de consumo, o escopo 2 uma aplicação corporativa com IA generativa incorporada, o escopo 3 sua própria aplicação sobre um modelo de terceiros pré-treinado, o escopo 4 um modelo de terceiros com ajuste fino e o escopo 5 um modelo treinado do zero por você.
cards:
  ai-security-governance-008:
    q: Um auditor pede a uma equipe que mostre quais registros de origem alimentaram um modelo e como foram transformados. Qual prática fornece isso?
    a: Rastreamento de linhagem de dados.
  ai-security-governance-012:
    q: Uma organização está aplicando a norma ISO/IEC 42001 ao seu trabalho de IA. Qual sistema de gestão a norma orienta a estabelecer, implementar, manter e aprimorar?
    a: Um Sistema de Gestão de Inteligência Artificial (AIMS).
  ai-security-governance-015:
    q: Por que os LLMs alucinam?
    a: Eles geram texto provável em vez de consultar fatos e, quando faltam dados de embasamento, preenchem a lacuna com conteúdo que soa plausível.
  ai-security-governance-017:
    q: Por que uma alucinação é um risco de negócio e não apenas um problema de qualidade?
    a: Respostas erradas fornecidas a clientes ou funcionários podem causar perdas financeiras, violações de conformidade e danos à reputação.
  ai-security-governance-001:
    q: Para que serve a Generative AI Security Scoping Matrix?
    a: Ela agrupa cargas de trabalho de IA generativa pela propriedade do modelo e dos dados para ajudar a identificar os controles de segurança aplicáveis.
  ai-security-governance-004:
    q: Cite as cinco disciplinas de segurança na Generative AI Security Scoping Matrix.
    a: Governança e conformidade, jurídico e privacidade, gerenciamento de riscos, controles e resiliência.
  ai-security-governance-007:
    q: Como a Generative AI Security Scoping Matrix classifica um modelo treinado internamente e uma aplicação que usa um modelo de terceiros pré-treinado?
    a: A matriz identifica os controles de segurança aplicáveis com base na propriedade do modelo e dos dados. Um modelo treinado internamente é o escopo 5; uma aplicação que usa um modelo de terceiros pré-treinado é o escopo 3.
---
A governança de IA inclui rastrear dados, gerenciar práticas de IA, compreender respostas não confiáveis e escolher controles de segurança para uma carga de trabalho.

### Como funciona

1. Rastreie as origens e transformações dos dados com a linhagem de dados para acompanhar fontes, reproduzir fluxos de trabalho e dar suporte a auditorias.
2. Use a ISO/IEC 42001 como a norma internacional para estabelecer e aprimorar um Sistema de Gestão de Inteligência Artificial.
3. Reconheça que um modelo de linguagem grande (LLM) pode produzir uma resposta confiante, porém incorreta, chamada de alucinação. A geração probabilística e a falta de dados de embasamento podem contribuir; o resultado pode causar perdas financeiras, violações de conformidade ou danos à reputação.
4. Use a Generative AI Security Scoping Matrix para agrupar uma carga de trabalho pela propriedade do modelo e dos dados e identificar os controles de segurança aplicáveis.

A matriz descreve cinco escopos:

| Escopo | Carga de trabalho |
|---|---|
| 1 | Aplicação pública para o consumidor |
| 2 | Aplicação corporativa com IA generativa incorporada |
| 3 | Sua própria aplicação em um modelo de terceiros pré-treinado |
| 4 | Modelo de terceiros com ajuste fino |
| 5 | Modelo treinado do zero |

### Dicas para a prova

- Se a questão mencionar rastrear a origem e as transformações dos dados de treinamento, pense em linhagem de dados, pois ela rastreia os dados ao longo de um fluxo de trabalho.
- Se a questão mencionar estabelecer um sistema de gestão de IA usando uma norma internacional, pense na ISO/IEC 42001, pois ela aborda o estabelecimento e o aprimoramento desse sistema.
- Se a questão mencionar que um LLM inventa uma resposta, pense em geração probabilística e falta de dados de embasamento, pois esses fatores podem contribuir para alucinações.
- Se a questão mencionar identificar controles de segurança para uma carga de trabalho de IA generativa, pense na matriz de escopo, pois ela agrupa cargas de trabalho por propriedade.

### Para lembrar

- As alucinações podem levar a decisões ruins, perdas financeiras, violações de conformidade e danos à reputação.
- A matriz tem cinco escopos e cinco disciplinas: governança e conformidade, jurídico e privacidade, gerenciamento de riscos, controles e resiliência.

> **Pegadinha:** Um modelo treinado internamente e uma aplicação que usa um modelo de terceiros pré-treinado pertencem a escopos diferentes na matriz. Use o escopo da carga de trabalho para identificar os controles de segurança aplicáveis.
