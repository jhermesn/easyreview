---
title: Trace types in Bedrock Agents Classic
level: professional
order: 102
facts:
  - id: enable
    text: "In Bedrock Agents Classic, InvokeAgent returns trace fields in the response stream only when the trace is enabled in the request, with enableTrace set to true."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: pre
    text: "PreProcessingTrace covers the step where the agent puts the user input in context, sorts it into a category and decides whether it is valid. It has an isValid field."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: post
    text: "PostProcessingTrace covers the step where the agent takes the final output of the orchestration and decides how to return the answer."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: custom
    text: "CustomOrchestrationTrace gives details of a custom orchestration step, in which the agent sets the order of its actions."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: routing
    text: "RoutingClassifierTrace holds the input and output of the routing classifier, which a supervisor agent with routing uses to send a request to a collaborator."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: failure
    text: "FailureTrace gives the reason why a step failed."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: guardrail
    text: "GuardrailTrace records the actions of the guardrail."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: collaborator
    text: "With multi-agent collaboration, each trace part names the collaborator agent in collaboratorName."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: caller-chain
    text: "callerChain lists the agents that forwarded the request, from the end user to the agent that published the trace."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: prompt-input
    text: "Every trace type except FailureTrace includes the prompt given to the model in that step and its inference settings."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: orchestration-trace
    text: An orchestration trace holds the rationale, the invocation input for an action group or knowledge base, and the observation that came back.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
cards:
  - id: agentic-ai-106
    q: "An application calls InvokeAgent for a Bedrock Agents Classic agent and gets the answer but no trace. What is missing?"
    a: "`enableTrace` set to **true** in the request.\nThe trace is not returned by default."
    trap: true
    facts: [enable]
  - id: agentic-ai-107
    q: "A Bedrock Agents Classic agent rejects a normal question before it calls any tool. Which trace explains it?"
    a: "**PreProcessingTrace**. In this step the agent sorts the input and decides whether it is valid."
    facts: [pre]
  - id: agentic-ai-108
    q: "The tools of a Bedrock Agents Classic agent return correct data, but the final wording drops half of it. Which trace should be read first?"
    a: "**PostProcessingTrace**. It covers how the final orchestration output becomes the answer."
    facts: [post]
  - id: agentic-ai-109
    q: "A supervisor in Bedrock Agents Classic sends a request to the wrong collaborator. Which trace shows the decision?"
    a: "**RoutingClassifierTrace**. It holds the input and output of the classifier that routes the request."
    facts: [routing]
  - id: agentic-ai-110
    q: "Several collaborators in Bedrock Agents Classic write to one trace stream. How do you tell which agent produced a step, and who called it?"
    a: "Read **collaboratorName** for the agent and **callerChain** for the agents between it and the user."
    facts: [collaborator, caller-chain]
  - id: agentic-ai-111
    q: "A Bedrock Agents Classic step stops with an error. Which trace holds the reason, FailureTrace or OrchestrationTrace?"
    a: "**FailureTrace**. It gives the reason why a step failed.\nOrchestrationTrace shows the reasoning, the input for an action group or knowledge base, and what came back."
    facts: [failure, orchestration-trace]
  - id: agentic-ai-112
    q: "A Bedrock Agents Classic agent with a guardrail returns a blocked message. Which trace shows what the guardrail did?"
    a: "**GuardrailTrace**. It records the actions of the guardrail."
    facts: [guardrail]
---
A Bedrock Agents Classic agent works in steps, and each kind of step has its own trace. To debug an answer, find the trace of the step where it first went wrong.

### How it works

1. The application calls `InvokeAgent` with `enableTrace` set to true.
2. Each chunk of the response stream carries a trace part.
3. The trace part names the agent, the session and the type of step.
4. In a team of agents it also names the collaborator and the chain of callers.

| Trace | Question it answers |
|---|---|
| Pre-processing | Was the input seen as valid, and in which category? |
| Orchestration | Why was this tool chosen, with which values, and what came back? |
| Routing classifier | Why did this collaborator get the request? |
| Custom orchestration | In which order did custom logic run the actions? |
| Post-processing | How did the result become the final answer? |
| Guardrail | What did the guardrail do? |
| Failure | Why did the step fail? |

### Exam cues

- If the question says the agent refuses valid input before any tool call, think pre-processing trace, because that step judges the input.
- If the question says wrong collaborator, think routing classifier trace, because it holds the routing decision.
- If the question says no trace appears, think `enableTrace`, because the trace must be requested.

### Remember

- The trace is off unless the request turns it on.
- `collaboratorName`: who did the step. `callerChain`: who passed the request on.

> **Trap:** A wrong final answer does not point to the last step. Read the traces in order and stop at the first wrong one.
