---
title: Using fewer tokens
level: associate
order: 10
facts:
  - id: output-price
    text: Bedrock model prices are listed separately for input and output tokens, and output often costs several times more; DeepSeek v3.2 in US East (N. Virginia) lists $0.62 per million input tokens and $1.85 per million output tokens.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: limit-and-ask
    text: To control response length, AWS advises setting a response length limit and adding a phrase to the prompt that asks the model to be brief.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost03-bp02.html
  - id: max-tokens
    text: maxTokens is the maximum number of tokens allowed in the generated response; a response that reaches it has the stopReason max_tokens.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: stop-seq
    text: A stop sequence is a sequence of characters that makes the model stop generating the response.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InferenceConfiguration.html
  - id: keyed
    text: When full text is not needed, AWS suggests asking the model to answer with a short key from a fixed set of options.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost03-bp02.html
  - id: trim
    text: AWS advises shortening prompts through testing, and notes that a separate large language model can be used to shorten a prompt.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost03-bp01.html
  - id: history
    text: In the Converse API, conversation context is kept by sending the earlier messages again in each later request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: passages
    text: In a Bedrock knowledge base, numberOfResults sets the maximum number of source chunks that a retrieval returns.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: count
    text: CountTokens returns, at no charge and before inference, the input token count the same request would be charged for; counting is model-specific.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html
  - id: usage
    text: A Converse response reports the input tokens, output tokens and total tokens of the call in its usage field.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_TokenUsage.html
  - id: metrics
    text: CloudWatch publishes InputTokenCount and OutputTokenCount for Bedrock runtime calls, with and without the ModelId dimension.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: thinking
    text: With extended thinking on Claude models, you are charged for the full thinking tokens, even when the response shows only a summary of them.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/claude-messages-extended-thinking.html
  - id: tuned
    text: "Prompt engineering and RAG spend context tokens on every call, while fine-tuning puts the knowledge in the model and can lower cost per request at high volume, after an upfront cost for data and training."
    source: https://aws.amazon.com/blogs/machine-learning/customize-amazon-nova-models-with-amazon-bedrock-fine-tuning/
  - id: static-knowledge
    text: "AWS lists assistants with a knowledge base embedded in the system prompt as an ideal case for system prompt caching."
    source: https://aws.amazon.com/blogs/machine-learning/optimizing-cost-and-latency-with-amazon-bedrock-prompt-caching/
  - id: agent-fixed
    text: "An agent pays for every system prompt token on each model invocation, so AWS advises short prompts and sending only the tool descriptions that the task needs."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentcost02-bp02.html
  - id: agent-budget
    text: "To bound agent cost, AWS advises a maximum iteration count, a confidence threshold and a token budget for each session."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentcost01-bp01.html
cards:
  - id: genai-cost-and-performance-001
    q: An Amazon Bedrock application has short prompts and long answers, and the bill is high. Which side should be reduced first?
    a: "The **output**.\nMany models price output tokens well above input tokens."
    facts: [output-price, limit-and-ask]
  - id: genai-cost-and-performance-002
    q: A team wants complete but brief answers from an Amazon Bedrock model and only lowers maxTokens. Is that enough?
    a: "No. **Ask for the length in the prompt** and keep `maxTokens` as protection.\nThe limit is a ceiling on tokens, not an instruction to be brief."
    trap: true
    facts: [limit-and-ask, max-tokens]
  - id: genai-cost-and-performance-003
    q: Code only needs to know whether an Amazon Bedrock model approves or rejects each record. How should the prompt ask for the answer?
    a: "As a **short key from fixed options**, not as prose.\nFewer output tokens, and the code reads it directly."
    facts: [keyed]
  - id: genai-cost-and-performance-004
    q: Each turn of a long Amazon Bedrock Converse chat costs more than the one before, although users type short messages. Why?
    a: "The **history is sent again** on every request.\nShorten or summarize old turns."
    facts: [history, trim]
  - id: genai-cost-and-performance-005
    q: A RAG application on Amazon Bedrock Knowledge Bases sends many weak passages with each question. Which retrieval setting cuts input tokens?
    a: "Lower **numberOfResults**.\nIt caps the number of source chunks returned."
    facts: [passages]
  - id: genai-cost-and-performance-006
    q: A team wants to use a second model to shorten a long context before an Amazon Bedrock call. What decides whether this saves money?
    a: "Whether the **saved input outweighs the extra call**.\nTest that the shortened prompt still meets the requirements."
    trap: true
    facts: [trim, output-price]
  - id: genai-cost-and-performance-007
    q: A team estimates Amazon Bedrock input tokens with one fixed characters-per-token rule for every model and content type. What is more reliable?
    a: "**CountTokens** on the real text, with the target model.\nTokenization differs by model."
    facts: [count]
  - id: genai-cost-and-performance-008
    q: An Amazon Bedrock answer from a Claude model with extended thinking shows little text, but billed output tokens are high. Why?
    a: "**Thinking tokens are billed** in full.\nThe summary you see is shorter than what was generated."
    trap: true
    facts: [thinking]
  - id: genai-cost-and-performance-051
    q: "A high-volume Amazon Bedrock task sends the same long examples with every request. How can fine-tuning cut its cost, and what offsets the saving?"
    a: "The tuned model has learned the task, so **prompts can be shorter**.\nData preparation and training cost money first, so it pays at high volume."
    facts: [tuned]
  - id: genai-cost-and-performance-052
    q: "An assistant on Amazon Bedrock answers from a short policy text that rarely changes. Does it need a vector store?"
    a: "Not necessarily. Put the text in the **system prompt and cache it**.\nRetrieval fits when the content is too large for the prompt or changes often."
    trap: true
    facts: [static-knowledge]
  - id: genai-cost-and-performance-053
    q: "An agent on Amazon Bedrock takes ten model calls for one user request. Why can its cost surprise a team that estimated one call, and what limits it?"
    a: "Each call **pays again** for the system prompt, history and tool descriptions sent.\nSet a maximum of iterations and a token budget for each session."
    facts: [agent-fixed, history, agent-budget]
---
Tokens drive the price of a model call. To spend less, generate less, send less and measure both. Start with the answer, because it is often the expensive side.

### How it works

1. Ask for the length and format you need, and set `maxTokens` as a ceiling.
2. End output early with a stop sequence when the useful part has a clear end.
3. For code that reads the answer, ask for a key or a compact structure.
4. Remove unused instructions, tools and examples from the input.
5. Shorten history and retrieve fewer, better passages.
6. For an agent, count tokens and calls for the whole task, send only the tools it needs and cap the iterations.
7. Measure: CountTokens before, `usage` after, CloudWatch for totals.
8. Run the quality tests again after each cut.

| Cut | Fits | Does not fit |
|---|---|---|
| `maxTokens` | A safety limit on length | Making answers concise |
| Stop sequence | A known end marker | A length target |
| Short key or structure | Output read by code | Answers people read |
| Knowledge in a cached system prompt | Small, stable text | Large or changing content |
| Fine-tuning to shorten prompts | High volume, stable task | Low volume |
| Compression by another model | Long context that repeats | Short, one-off prompts |

### Exam cues

- If the question says reduce cost of long answers, think prompt instruction plus `maxTokens`, because output is often the dearer side.
- If the question says count tokens before sending, think CountTokens.
- If the question says cost grows with each chat turn, think history that is sent again.
- If the question says one agent request costs far more than one call, think repeated context in each step.
- If the question says high output tokens with little visible text, think reasoning.

### Remember

- `maxTokens` caps the response; a cut answer has `stopReason` `max_tokens`.
- CountTokens is free and depends on the model.
- Extended thinking is billed in full.
- Agents need a cap on iterations and a token budget for each session.

> **Trap:** A saving that breaks answers is not a saving. Retries and complaints cost more than the tokens removed, so test quality after each cut.
