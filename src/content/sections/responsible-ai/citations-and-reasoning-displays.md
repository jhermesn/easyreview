---
title: Citations and reasoning for users
level: associate
order: 110
facts:
  - id: citations
    text: RetrieveAndGenerate returns citations that tie a segment of the answer, with its character positions, to retrieved references with their content, location and metadata.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_RetrieveAndGenerate.html
  - id: metadata
    text: For Amazon S3 sources, a source chunk's metadata keys and values come from the .metadata.json file kept with the document.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html
  - id: placeholder
    text: A custom knowledge base prompt template needs the $output_format_instructions$ placeholder, or the response shows no citations.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: references-unfiltered
    text: With Knowledge Bases, guardrails apply to the input and the generated response, not to the retrieved references.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html
  - id: grounding
    text: Contextual grounding checks in Amazon Bedrock Guardrails treat information that is new compared with the reference source as ungrounded.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: score
    text: A knowledge base retrieval result carries a score for its level of relevance to the query.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_KnowledgeBaseRetrievalResult.html
  - id: reasoning
    text: Model reasoning, or chain of thought, breaks a task into steps before answering, which adds latency and output tokens.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-reasoning.html
  - id: summarized
    text: With extended thinking, Claude 4 models on Amazon Bedrock return a summary of the thinking, and you are billed for the full thinking tokens.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/claude-messages-extended-thinking.html
  - id: confidence
    text: Confidence scores shown to users should be tested for correlation with accuracy, because some methods give misleading scores.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raisp02-bp07.html
  - id: guidance
    text: User guidance should help people judge when to trust an output, when to verify it elsewhere and when to override or ignore it.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raigt01-bp04.html
  - id: contest
    text: After an interaction, users should be able to understand, challenge and give feedback on AI outputs.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc04-bp01.html
cards:
  - id: responsible-ai-099
    q: An application on Amazon Bedrock Knowledge Bases must show which passage supports each part of a generated answer. What should it read from RetrieveAndGenerate?
    a: "The **citations** list.\nEach entry links an answer segment to its retrieved references, with location and metadata."
    facts: [citations]
  - id: responsible-ai-100
    q: After a team replaces the Amazon Bedrock Knowledge Bases prompt template with its own, answers stop showing citations. What is the likely cause?
    a: "The template lacks **`$output_format_instructions$`**.\nCitations are not displayed without that placeholder."
    trap: true
    facts: [placeholder]
  - id: responsible-ai-101
    q: An Amazon Bedrock assistant shows a citation under each claim. Does the citation prove that the claim is correct?
    a: "No. It shows **which source** the text is tied to.\nHelp users verify important claims in the source itself."
    trap: true
    facts: [citations, guidance]
  - id: responsible-ai-102
    q: A guardrail masks sensitive data in Amazon Bedrock Knowledge Base answers. Will it also mask that data in the returned source passages?
    a: "No. Guardrails cover the input and the generated response, **not the references**.\nHandle the passages before showing them."
    trap: true
    facts: [references-unfiltered]
  - id: responsible-ai-104
    q: A team wants to show users a certainty percentage that a model states about its own answer. What should be done first?
    a: "Test whether the score **tracks real accuracy**.\nSome confidence methods mislead users."
    facts: [confidence]
  - id: responsible-ai-106
    q: Users of an AI answer service need to dispute an answer that affects them. Besides showing sources, what should the design offer?
    a: "A way to **challenge the output and send feedback**.\nShowing sources alone gives no way to correct an error."
    facts: [contest]
---
People can judge an answer only if they can see what it rests on. Citations show the source. A reasoning display shows the model's steps. Neither one proves the answer is right.

### How it works

1. Retrieve passages and generate the answer with citations.
2. Show each source's title, date and link from its metadata and location.
3. Check grounding, and say that no source was found when nothing supports an answer.
4. Show uncertainty, such as few or old sources or low relevance scores.
5. Offer a way to give feedback or challenge the answer.
6. Keep the answer and its sources together, so a complaint can be reviewed later.

| Signal | What it tells the user | What it does not |
|---|---|---|
| Citation | Which passage a segment is tied to | That the passage was read correctly |
| Relevance score | How relevant a result is to the query | That the content is true |
| Reasoning text | Steps the model wrote | Proof of why it answered |
| Stated confidence | What the method outputs | Accuracy, until you test it |

If you write your own prompt around retrieved chunks, number the passages, ask for the number in the answer and check that each number exists.

### Exam cues

- If the question says show sources for a RAG answer, think RetrieveAndGenerate citations.
- If the question says citations disappeared after a prompt change, think the output format placeholder.
- If the question says block unsupported claims, think contextual grounding checks.

### Remember

- Guardrails do not filter the retrieved references.
- Summarized thinking is billed at the full thinking token count.
- Test confidence scores before showing them.

> **Trap:** A fluent explanation can look like evidence. Show sources people can open, and treat reasoning text as more model output.
