---
source: 5f93e21b1e07
title: Consentimento, residência e soberania de dados de IA
facts:
  purpose: Dados coletados para prestar um serviço podem exigir novo consentimento antes de serem usados para treinar um modelo de machine learning.
  synthetic: Dados sintéticos podem substituir dados reais para treinamento e testes quando privacidade ou licenciamento forem um problema.
  sovereignty: A soberania de dados sujeita os dados às leis do local onde são armazenados, processados ou transmitidos.
  residency: Quando os dados precisam permanecer em uma região geográfica, o recurso geographic cross-Region inference do Amazon Bedrock mantém o processamento dentro de um limite como os EUA ou a UE.
  residency-logs: Requisitos de residência de dados podem se estender aos dados de log, portanto os objetivos de controle devem definir onde os elementos registrados em log podem ser mantidos.
cards:
  ai-security-governance-082:
    q: Uma empresa possui dados de clientes coletados para prestar um serviço e quer treinar um modelo de IA com eles. Ter os dados é suficiente?
    a: Não. Verifique se a permissão cobre essa finalidade. Um novo consentimento pode ser necessário; até lá, use dados permitidos ou sintéticos.
  ai-security-governance-083:
    q: Uma regra de residência cobre os dados usados por um sistema de IA, e seu banco de dados principal está no país certo. O que mais precisa ser verificado?
    a: Onde os dados são processados e onde logs, backups e cópias derivadas são mantidos. Verifique a configuração real antes de aprovar uma mudança.
  ai-security-governance-084:
    q: Criptografar dados atende a um requisito de que eles permaneçam em um único país?
    a: Não. A criptografia protege o conteúdo, enquanto a residência trata da localização. Dados criptografados armazenados ou processados em outro lugar continuam em outro lugar.
---
Duas perguntas decidem se um projeto de IA pode usar um conjunto de dados: a permissão cobre essa finalidade e onde os dados podem estar? Ter os dados e criptografá-los não responde a nenhuma das duas.

### Como funciona

1. Verifique por que os dados foram coletados e com o que as pessoas concordaram.
2. Se a permissão não cobrir treinamento ou outro uso de IA, obtenha novo consentimento ou projete com dados permitidos ou sintéticos.
3. Liste todos os locais onde os dados são armazenados, processados ou enviados, incluindo logs, backups e cópias derivadas.
4. Compare esses locais com a regra de residência e verifique a configuração real antes de aprovar uma mudança.

| Termo | Pergunta que responde |
|---|---|
| Consentimento | Podemos usar os dados para essa finalidade? |
| Residência de dados | Em qual local os dados devem permanecer? |
| Soberania de dados | As leis de quem se aplicam aos dados? |

### Dicas para a prova

- Se a questão mencionar que os dados foram coletados para outro serviço, pense em finalidade e consentimento, pois a permissão não é transferida automaticamente.
- Se a questão mencionar que o banco de dados principal está no país certo, pense em logs e cópias, pois a regra também pode abrangê-los.
- Se a questão mencionar manter o processamento do Amazon Bedrock dentro dos EUA ou da UE, pense em geographic cross-Region inference, pois ele permanece dentro desse limite.

### Para lembrar

- Dados sintéticos podem substituir dados reais quando privacidade ou licenciamento forem um problema.
- Os dados ficam sujeitos às leis do local onde são armazenados, processados ou transmitidos.

> **Pegadinha:** A criptografia não atende a um requisito de residência. Dados criptografados em outro país continuam em outro país.
