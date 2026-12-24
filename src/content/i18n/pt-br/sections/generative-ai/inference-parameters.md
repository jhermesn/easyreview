---
source: 84e7e1c23273
title: Parâmetros de inferência
facts:
  sampling: Para cada próximo token, o modelo calcula uma distribuição de probabilidade e faz uma amostragem a partir dela; os parâmetros de inferência ajustam essa distribuição ou limitam a resposta.
  temperature: Uma temperatura mais baixa faz o modelo escolher tokens de maior probabilidade e responder de forma mais determinística; uma temperatura mais alta torna tokens de menor probabilidade mais prováveis e as respostas mais aleatórias.
  top-k: Top K é o número de tokens candidatos mais prováveis que o modelo considera para o próximo token; com Top K de 50, ele escolhe entre os 50 tokens mais prováveis.
  top-p: Top P é a parcela da distribuição de probabilidade acumulada que o modelo considera; com Top P de 0.8, ele escolhe entre os tokens nos 80% superiores da distribuição.
  length: Os parâmetros de tamanho de resposta definem o número mínimo ou máximo de tokens retornados, e as penalidades desencorajam respostas longas ou tokens repetidos.
  defaults: Os padrões e intervalos dos parâmetros de inferência dependem do modelo.
  stop-sequences: Sequências de parada (stop sequences) são sequências de caracteres que fazem o modelo parar de gerar assim que produz uma delas.
cards:
  generative-ai-014:
    q: Uma equipe jurídica quer respostas consistentes e factuais de um LLM com pouca variação entre execuções. Como ela deve configurar a temperatura?
    a: Baixa (próxima de 0). Uma temperatura mais baixa favorece os tokens mais prováveis, gerando respostas mais determinísticas.
  generative-ai-015:
    q: Uma equipe de marketing quer slogans mais criativos e variados a partir do mesmo prompt. Qual parâmetro de inferência ela deve aumentar?
    a: Temperatura (ou Top P / Top K), que permite ao modelo escolher tokens de menor probabilidade.
  generative-ai-016:
    q: Qual parâmetro de inferência define um número fixo de tokens mais prováveis para escolher?
    a: Top K. Já o Top P usa uma parcela da probabilidade acumulada.
  generative-ai-017:
    q: Qual parâmetro de inferência influencia a porcentagem de candidatos mais prováveis que o modelo considera para o próximo token?
    a: Top P.
  generative-ai-018:
    q: As respostas de um modelo estão longas demais e custando caro. Qual parâmetro de inferência ajuda diretamente?
    a: O parâmetro de tamanho de resposta (máximo de tokens), que limita o número de tokens retornados.
  generative-ai-019:
    q: Definir a temperatura como 0 treina o modelo novamente para ser mais preciso?
    a: |-
      Não. Os parâmetros de inferência apenas mudam como uma resposta é amostrada; os parâmetros do modelo permanecem os mesmos.
      Isso torna a saída mais consistente, não mais correta.
  generative-ai-040:
    q: Uma aplicação quer que o modelo pare de escrever assim que gerar o texto "END". Qual parâmetro de inferência faz isso?
    a: Uma sequência de parada (stop sequence). Quando o modelo gera uma sequência de parada especificada, ele para de gerar mais tokens.
---
Parâmetros de inferência são ajustes configurados por solicitação. Temperatura, Top K e Top P controlam o quão ousado o modelo é ao escolher cada próximo token; as configurações de tamanho limitam o quanto ele escreve.

### Como funciona

1. O modelo pontua cada próximo token possível com uma probabilidade.
2. Top K mantém um número fixo dos melhores candidatos; Top P mantém o menor conjunto que cobre uma parcela da probabilidade.
3. A temperatura remodela as probabilidades: baixa concentra na melhor escolha, alta achata a distribuição.
4. O modelo amostra um token e repete até atingir uma condição de parada ou o limite de tamanho.

| Parâmetro | Valor menor | Valor maior |
|---|---|---|
| Temperatura | Mais previsível | Mais aleatório, criativo |
| Top K | Menos candidatos | Mais candidatos |
| Top P | Parcela menor da distribuição | Parcela maior |
| Tamanho máximo | Saída mais curta e mais barata | Saída mais longa |

### Dicas para a prova

- Se a questão mencionar respostas consistentes, determinísticas ou factuais, pense em temperatura mais baixa.
- Se a questão mencionar saída criativa ou variada, pense em temperatura mais alta ou Top P.
- Se a questão mencionar uma contagem de tokens candidatos, pense em Top K; em uma porcentagem, pense em Top P.
- Se a questão mencionar limitar custo ou tamanho da resposta, pense em tamanho máximo (tokens).
- Se a questão mencionar interromper a geração em um marcador específico, pense em sequências de parada (stop sequences).

### Para lembrar

- Temperatura baixa = mais determinístico; alta = mais aleatório.
- Padrões e intervalos variam conforme o modelo.

> **Pegadinha:** Temperatura mais baixa não impede alucinações; ela apenas faz o modelo escolher consistentemente os tokens mais prováveis, que ainda podem estar errados. A fundamentação (RAG) trata da precisão.
