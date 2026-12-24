---
title: Lex and Connect for contact centers
level: associate
order: 30
facts:
  - id: connect
    text: Amazon Connect Customer is the current name of Amazon Connect, the contact center service with voice and chat, routing to agents and performance tracking.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html
  - id: flow
    text: In a contact flow, a Get customer input block invokes the conversational bot, and a Check contact attributes block can route on the Lex session attributes.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/agentic-self-service.html
  - id: lambda
    text: Contact flows can invoke Lambda functions to read from or call your own systems and take different paths based on the result.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-lambda-functions.html
  - id: build
    text: With Amazon Bedrock, Lex V2 can build a bot from a natural language description and generate sample utterances for its intents.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/generative-features.html
  - id: assisted-slot
    text: Assisted slot resolution uses a Bedrock model to retry unresolved values of some built-in slots, such as date, number and city, but not custom slots.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/assisted-slot.html
  - id: qna
    text: AMAZON.QnAIntent answers from a knowledge store when an utterance matches no other intent, not during slot elicitation, and cannot share a bot locale with the Kendra search intent.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/built-in-intent-qna.html
  - id: lex
    text: Amazon Lex V2 gives conversational bots natural language understanding and automatic speech recognition for voice and text.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html
  - id: agentic
    text: Agentic self-service uses orchestrator AI agents that reason over several steps and call MCP tools until the issue is resolved or must be escalated.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/agentic-self-service.html
  - id: escalate
    text: A custom Escalate tool can pass the reason, a summary, the customer intent and sentiment to the flow and on to the human agent.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/agentic-self-service.html
  - id: assist
    text: Connect AI agents also help human agents in real time by detecting intent and offering answers, documents and recommended actions.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/amazon-q-connect.html
  - id: guardrails
    text: Connect AI agents use Amazon Bedrock guardrails that you create in the Connect admin website, up to three custom ones, with policies such as denied topics.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/create-ai-guardrails.html
  - id: analytics
    text: Connect conversational analytics shows sentiment and contact themes, redacts sensitive data and can pre-fill agent evaluation forms.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens.html
cards:
  - id: lex-016
    q: A caller must change a booking by phone, which needs intent detection and a lookup in a company database. What part does each of Amazon Connect, Lex and Lambda play?
    a: "**Connect** runs the call flow, **Lex** understands the request, and **Lambda** reads or changes the data."
    facts: [flow, lambda, lex]
  - id: lex-017
    q: An Amazon Connect flow must send callers to different queues depending on what a Lex bot captured. What does the flow read?
    a: "The **Lex session attributes**, with a Check contact attributes block."
    facts: [flow]
  - id: lex-008
    q: A Lex V2 bot often fails to understand unusual ways of saying a date. Which generative feature helps without writing custom slot types?
    a: "**Assisted slot resolution**, which retries unresolved built-in slot values with a Bedrock model."
    facts: [assisted-slot]
  - id: lex-009
    q: Will assisted slot resolution in Lex V2 improve recognition of a company's custom product-code slot type?
    a: "**No.** It applies only to certain built-in slots, not custom ones."
    trap: true
    facts: [assisted-slot]
  - id: lex-010
    q: A Lex V2 booking bot must also answer open policy questions from documents, without an intent for each question. What fits?
    a: "**AMAZON.QnAIntent** with a knowledge base.\nIt handles utterances that match no other intent."
    facts: [qna]
  - id: lex-011
    q: In Amazon Connect, self-service must chain several backend actions in one conversation without returning to the flow after each step. What fits?
    a: "**Agentic self-service** with an orchestrator AI agent and MCP tools.\nA single-intent bot suits fixed tasks better."
    facts: [agentic]
  - id: lex-012
    q: When an Amazon Connect AI agent hands a customer to a person, the customer should not have to repeat everything. What should be configured?
    a: "An **Escalate tool** that captures summary, intent and reason, which the flow passes to the human agent."
    facts: [escalate]
  - id: lex-013
    q: Human agents in Amazon Connect need suggested answers and documents while they are still on the call. What fits?
    a: "**Connect AI agents** for real-time assistance.\nAnalytics of finished contacts is a different need."
    facts: [assist, analytics]
  - id: lex-014
    q: A supervisor wants sentiment, sensitive data redaction and pre-filled evaluations for Amazon Connect contacts. What fits?
    a: "**Connect conversational analytics**."
    facts: [analytics]
  - id: lex-015
    q: Topics that an Amazon Connect AI agent must refuse are to be enforced. Where is this set?
    a: "In an **AI guardrail** for the AI agent, built on Bedrock guardrails."
    facts: [guardrails]
---
A contact center needs more than a bot. Connect handles the contact, Lex understands requests, Lambda reaches business systems, and AI agents add open-ended help. The mental model is that the flow is in charge and everything else is a step it calls.

### How it works

1. A call or chat enters a Connect flow.
2. The flow invokes a Lex bot or an AI agent.
3. Lex finds the intent and collects slot values; Lambda reads or changes data.
4. The flow checks the result and continues with self-service or transfers to a queue.
5. On transfer, pass the collected context to the person.
6. After the contact, analytics review quality and sentiment.

| Need | Choose |
|---|---|
| Fixed task with required fields | Lex intent with slots |
| Open questions from documents | QnAIntent or an AI agent with a knowledge base |
| Multi-step actions in one conversation | Agentic self-service |
| Help for the human agent | AI agent assistance |
| Review of contacts | Conversational analytics |

### Exam cues

- If the question says route based on what the bot collected, think Lex session attributes in the flow.
- If the question says answer FAQs the intents do not cover, think QnAIntent.
- If the question says resolve a request with several tool calls, think agentic self-service.
- If the question says suggestions for agents during calls, think Connect AI agents.

### Remember

- Assisted slot resolution: built-in slots only.
- QnAIntent does not trigger during slot elicitation.
- A bot locale cannot use both QnAIntent and the Kendra search intent.

> **Trap:** A bot and an analytics tool are not the same as agent assistance. Match who is being helped and when.
