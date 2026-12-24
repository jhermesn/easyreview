---
title: Structured prompts and optimization
level: professional
order: 50
facts:
  - id: sp-sections
    text: Clear section delimiters, using Markdown, XML tags or a similar structure, help a model attend to each part of a prompt and understand the query.
    source: https://docs.aws.amazon.com/nova/latest/nova2-userguide/prompting-bring-focus.html
  - id: sp-long
    text: For long inputs, AWS advises putting the documents near the start of the prompt, before the question, and the instructions at the end.
    source: https://docs.aws.amazon.com/nova/latest/userguide/prompting-long-context.html
  - id: sp-cache
    text: Prompt caching depends on an exact prefix match, so static content goes at the start; a changed prefix causes a cache miss.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: sp-default
    text: Giving the model a default answer for cases where it is unsure, such as "I don't know", can stop confident-sounding wrong answers.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html
  - id: sp-examples
    text: Few-shot examples should cover common and edge cases, because biased examples can bias the output.
    source: https://docs.aws.amazon.com/nova/latest/userguide/prompting-examples.html
  - id: sp-prefill
    text: Prefilling the start of the assistant's answer can steer the format and skip preambles; on Amazon Nova it works only when reasoning is off.
    source: https://docs.aws.amazon.com/nova/latest/nova2-userguide/advanced-prompting-techniques.html
  - id: sp-schema
    text: Structured outputs constrains a response to a JSON schema or tool definition, which removes the errors and retries of prompt-only format requests.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: sp-reasoning
    text: Model reasoning helps multi-step analysis and math, adds latency and output tokens, and is a poor fit for simple tasks.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-reasoning.html
  - id: sp-native
    text: For cases where thinking helps tool calling, AWS advises using Nova 2's reasoning mode instead of prompting the model to think inside tags.
    source: https://docs.aws.amazon.com/nova/latest/nova2-userguide/advanced-prompting-techniques.html
  - id: sp-simple-opt
    text: Simple prompt optimization quickly rewrites one short prompt (about 1,000 tokens or less) for one chosen model, without evaluation data.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-optimize.html
  - id: sp-adv-opt
    text: Advanced Prompt Optimization rewrites prompt templates using evaluation samples and a metric, comparing up to five models, and suits a model migration.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/advanced-prompt-optimization-how.html
  - id: sp-template
    text: When a prompt asks for JSON or XML, AWS recommends giving the model an output schema to follow in the prompt itself.
    source: https://docs.aws.amazon.com/nova/latest/userguide/prompting-structured-output.html
  - id: sp-trim
    text: When retrieved context grows too large, AWS advises dropping passages below a relevance threshold and shortening long ones, instead of sending everything.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp02.html
  - id: context-window
    text: The context window is the maximum amount of text, measured in tokens, that an LLM can process in a single inference call; exceeding it causes inference failures.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/definitions.html
  - id: map-reduce
    text: "To summarize input longer than the token limit, split it into chunks that fit, process each chunk, then combine the partial results in a last step. This is called map reduce."
    source: https://aws.amazon.com/blogs/machine-learning/techniques-for-automatic-summarization-of-documents-using-language-models/
cards:
  - id: prompt-engineering-040
    q: A prompt mixes rules, a long pasted contract and a question, and the model sometimes follows sentences from the contract. What structural change helps?
    a: "Put each part in its own **tagged section**, such as rules, document and question.\nDelimiters help the model keep data apart from instructions. They are not a security control alone."
    facts: [sp-sections]
  - id: prompt-engineering-041
    q: A prompt holds a very long document and one question about it. Which should come first?
    a: "The **document**, with the question and instructions at the end."
    facts: [sp-long]
  - id: prompt-engineering-043
    q: A question-answering prompt makes up an answer when the supplied text does not contain it. What should the prompt add?
    a: "A **default answer**, such as replying that the information is not in the text.\nIt gives the model a way out other than guessing."
    facts: [sp-default]
  - id: prompt-engineering-045
    q: Should a simple sentiment label task turn on model reasoning to be safe?
    a: "No. Reasoning adds latency and output tokens.\nKeep it for multi-step problems."
    trap: true
    facts: [sp-reasoning]
  - id: prompt-engineering-046
    q: A team moves to another Bedrock model and has test samples and a metric for its prompts. Which optimization feature fits?
    a: "**Advanced Prompt Optimization**.\nIt rewrites templates against the samples and can compare the current model with others."
    facts: [sp-adv-opt]
  - id: prompt-engineering-047
    q: An author wants a quick rewrite of one short prompt for a chosen Bedrock model, with no test data. Which feature fits?
    a: "**Simple prompt optimization**.\nIt rewrites one prompt for one model. Test the result before release."
    facts: [sp-simple-opt]
  - id: prompt-engineering-084
    q: "What does a response format template in a prompt give you, and what does structured outputs on Amazon Bedrock add?"
    a: "The template **describes** the fields, order and types, so answers are consistent.\n- Structured outputs **enforces** the JSON schema."
    facts: [sp-template, sp-schema]
  - id: prompt-engineering-085
    q: "An application cuts its prompt to fit the context window, and the model starts to ignore the rules at the end. What should be cut first?"
    a: "**Low-relevance passages and old history**, never the instructions.\n- Build the prompt from parts and trim each part on its own, not the final text."
    trap: true
    facts: [sp-trim]
  - id: generative-ai-072
    q: "A report is longer than the context window of a foundation model on AWS, and the summary must use all of it. What fits better than cutting the text?"
    a: "**Split** it into chunks that fit, summarize each one and combine the results in a last call.\nCutting the text loses facts."
    trap: true
    facts: [map-reduce, context-window]
---
A long prompt is easier for a model to follow, and for people to maintain, when each part has its place. Think of it as a form with labelled fields: rules, context, examples, data, question and output format.

### How it works

1. Put fixed content (role, rules, examples, shared documents) first, so it can be cached.
2. Mark sections with tags or headings.
3. Put long documents before the question, and the instruction at the end.
4. State the output you want and how you will judge success.
5. Say what to answer when the context has no answer.
6. When the prompt is too long, drop weak passages and old turns, not the instructions.
7. Test, then optimize for the model you will use.

| Need | Control |
|---|---|
| Show the style or edge cases | Varied few-shot examples |
| Same fields in every answer | A response format template: field names, order, types and the value for missing data |
| Nudge the format | Prefill, where the model allows it |
| Guarantee the JSON shape | Structured outputs |
| Multi-step problem | Model reasoning |

| Optimization | Input | Fits |
|---|---|---|
| Simple | One short prompt | A fast rewrite for one model |
| Advanced | Templates, samples, metric | Migration or measured tuning |

A rewrite from either feature is a candidate. Compare it with the current prompt on your own test set, and repeat this when you change model family.

### Exam cues

- If the question says repeated long prefix costs too much, think fixed content first and prompt caching.
- If the question says invented answers when facts are missing, think a default answer.
- If the question says strict JSON for code, think structured outputs.
- If the question says all of a long document must count, think split, process and combine, because trimming drops content.
- If the question says migrate prompts to a new model using metrics, think Advanced Prompt Optimization.

### Remember

- Documents first, question last, fixed part at the start.
- Simple optimization: one prompt, one model, about 1,000 tokens.
- Advanced: up to 5 models, needs an evaluation method.

> **Trap:** "Think step by step" text is not the only way to get reasoning. When a model has a reasoning mode, try it first and measure the cost.
