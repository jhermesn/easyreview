---
title: Diagnosing generative AI problems
level: foundational
order: 55
facts:
  - id: gap-analysis
    text: "Improving a prompt is iterative: test it, find where the model falls short, then refine the prompt or the evaluation criteria."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-context.html
  - id: clear-instructions
    text: Models give undesirable responses when the instructions or the prompt format are not consistent, clear and concise.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html
  - id: output-constraints
    text: A prompt can state constraints on the output, such as its length or form.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html
  - id: knowledge
    text: RAG suits answers that must rest on specific, private or current documents, and in most cases it beats fine-tuning as the first way to add knowledge.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html
  - id: freshness
    text: RAG can include new documents within minutes and points to its sources; fine-tuning takes hours to days and gives no source references.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html
  - id: behavior
    text: Consider fine-tuning to teach a style, format or specialist vocabulary that prompts and RAG alone struggle to reproduce, or to sharpen a narrow, repetitive task.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html
  - id: labeled-examples
    text: In Amazon Bedrock, supervised fine-tuning trains a model on labeled examples so it learns which outputs belong to certain inputs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html
  - id: metadata-filter
    text: Filters on document metadata can improve the relevance of what an Amazon Bedrock knowledge base retrieves, for example by limiting it to recently updated documents.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: crowding
    text: Retrieved passages of low relevance take space in the prompt away from more useful context.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp02.html
  - id: long-input
    text: Summarizing the conversation or keeping only its recent part stops prompts from growing with every turn.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp02.html
  - id: guardrail-role
    text: Amazon Bedrock Guardrails filters undesirable content and can block or mask sensitive information in prompts and responses.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html
cards:
  - id: generative-ai-041
    q: An assistant gives correct facts, but the answers are too long and too formal. What should be fixed first?
    a: The prompt. State the tone, length and format. The model already has the facts, so more data does not address the complaint.
    trap: true
    facts: [clear-instructions, output-constraints]
  - id: generative-ai-042
    q: "A chatbot quotes last year's prices with confidence. Which fix fits: clearer wording, retrieval or fine-tuning?"
    a: Retrieval (RAG) from the current price documents. The facts are missing or old, and RAG can include new documents within minutes.
    facts: [knowledge, freshness]
  - id: generative-ai-043
    q: After careful prompt work with examples, a model still does not hold the specialized writing style a business needs. Which option comes next?
    a: Fine-tuning on labeled examples of the style. The problem is behavior, not missing knowledge.
    facts: [behavior, labeled-examples]
  - id: generative-ai-044
    q: What one question separates a need for RAG from a need for fine-tuning?
    a: Does the model lack knowledge or behave in the wrong way? Missing or changing knowledge points to RAG. Persistent wrong behavior points to fine-tuning.
    facts: [knowledge, behavior]
  - id: generative-ai-045
    q: A document assistant mixes details from unrelated products into its answers. Will retrieving more passages help?
    a: No. More passages add more noise. Filter the retrieval, for example by document metadata, so only relevant sources reach the model.
    trap: true
    facts: [metadata-filter, crowding]
  - id: generative-ai-046
    q: A model answers well in short chats but loses track of agreed details in long ones. What does the pattern suggest?
    a: A problem with managing the context, not with knowledge. Summarize older turns and keep the details that still apply.
    facts: [long-input]
  - id: generative-ai-047
    q: Can a guardrail correct an assistant that lacks product facts or uses the wrong format?
    a: No. A guardrail filters, blocks or masks content. Use RAG for missing facts and the prompt for the format.
    trap: true
    facts: [guardrail-role, knowledge, output-constraints]
  - id: generative-ai-048
    q: Users complain that an assistant is "bad". What should the team do before buying more data or a larger model?
    a: Collect examples, find where the answers fall short, then choose the fix that matches the cause.
    facts: [gap-analysis]
---
When a generative AI answer disappoints, the symptom points to the fix. Decide first whether the model lacks knowledge, behaves in the wrong way, or receives too much or unsuitable context. Fine-tuning means further training of a model on examples. Retrieval augmented generation (RAG) gives the model documents to use while it answers.

### How it works

1. Collect real examples of the problem.
2. Name the symptom and its cause.
3. Apply the simplest fix that addresses that cause, then test again.

| Symptom | Likely cause | Fix to try first |
|---|---|---|
| Right facts, wrong tone, length or format | Unclear instructions | Improve the prompt |
| Old, missing or company-specific facts | The model lacks the knowledge | RAG |
| Details from unrelated documents | Retrieval brings irrelevant passages | Filter the retrieval |
| Good in short chats, poor with long input | Too much context | Summarize or trim the context |
| Wrong behavior after good prompts and examples | The behavior must be learned | Fine-tuning |
| Harmful or sensitive content | No content control | Guardrails |

### Exam cues

- If the question says facts are right but the tone or format is wrong, think prompt work, because the model already has the knowledge.
- If the question says facts change often, think RAG, because fine-tuning cannot follow frequent changes.
- If the question says a consistent style or a narrow repeated task that prompts struggle to reach, think fine-tuning, because it teaches behavior.
- If the question says failures appear only with long input, think context management, because short inputs prove the model can do the task.
- If the question says answers mix unrelated sources, think retrieval filters, because more context adds more noise.

### Remember

- Knowledge problem: RAG. Behavior problem: prompt first, then fine-tuning.
- Guardrails restrict content. They add no facts.
- Diagnose before spending on data, training or a larger model.

> **Trap:** Fine-tuning sounds like the way to teach a model your documents. For facts, start with RAG, which can also show the source.
