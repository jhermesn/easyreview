---
title: Reasoning loops on Step Functions
level: professional
order: 40
facts:
  - id: react
    text: A ReAct-style loop interleaves reasoning, tool calls and observation, and fits open-ended tasks where the next step can't be predicted at design time.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf02-bp01.html
  - id: plan
    text: Plan-then-execute shapes separate planning from execution and bound the iterations by the length of the plan instead of by the model's willingness to keep looping.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf02-bp01.html
  - id: reflect
    text: Reflect-and-revise shapes add explicit critique cycles with a hard cap on revision passes, and a structured "no further revision needed" signal can end them early.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf02-bp01.html
  - id: cot
    text: The output of a single model call may include reasoning steps (chain of thought), and a basic reasoning agent uses no memory, tools or state management.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/basic-reasoning-agents.html
  - id: stop
    text: In client-side tool use a Converse response that stops with tool_use asks the application to run the tool and send back a toolResult.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html
  - id: choice
    text: A Step Functions Choice state adds conditional logic that decides which state runs next.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-choice.html
  - id: invoke
    text: Step Functions has an optimized Amazon Bedrock integration that calls InvokeModel from a task and can read the input from, and write the output to, Amazon S3.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html
  - id: payload
    text: The data passed to or returned by a state is limited to 256 KiB, so AWS advises storing larger data in Amazon S3.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html
  - id: history
    text: An execution history is capped at 25,000 events, and the execution fails there unless event 25,000 is its success, so long loops need new executions or child executions.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html
  - id: standard
    text: Standard workflows run for up to one year, keep an execution history for audit and are billed by state transition.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
  - id: express
    text: Express workflows run for up to five minutes, suit high volume and do not support the run a job (.sync) or callback patterns.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
  - id: harness
    text: Step Functions can invoke an AgentCore harness, which runs the model, tool and multi-turn loop itself; only the Request Response pattern is supported and the task lasts at most 15 minutes.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrockagentcore.html
  - id: body-check
    text: "Step Functions does not validate the Body field of its optimized InvokeModel integration. The field holds parameters specific to the target model."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html
  - id: harness-text
    text: "The Step Functions task for an AgentCore harness returns only the text of the final message. Tool use and reasoning blocks are left out, and the console links to CloudWatch for the view of each turn."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrockagentcore.html
  - id: guardrail-step
    text: "Through the AWS SDK integration, a workflow can also call Amazon Bedrock Runtime actions, such as ApplyGuardrail between two model calls."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/supported-services-awssdk.html
cards:
  - id: agentic-ai-026
    q: A task on Amazon Bedrock needs tool calls, and which call comes next depends on what the last one returned. Which reasoning shape fits?
    a: "A **ReAct** loop.\nIt alternates reasoning, a tool call and observing the result, for steps that can't be predicted."
    facts: [react]
  - id: agentic-ai-027
    q: An agent on AWS should settle its whole list of steps before acting, so the number of iterations is bounded. Which shape fits?
    a: "**Plan-then-execute**.\nThe plan's length bounds the iterations, instead of the model deciding whether to keep looping."
    facts: [plan]
  - id: agentic-ai-028
    q: A model writes out step-by-step reasoning inside one answer from Amazon Bedrock. Is that a ReAct agent?
    a: "No. That is **chain of thought** in a single call.\nReAct spans several calls, with real tool results observed between them."
    trap: true
    facts: [cot, react]
  - id: agentic-ai-029
    q: A Step Functions state machine drives a model's tool loop on Amazon Bedrock. How is the loop made to stop after a fixed number of turns?
    a: "Keep a **counter in the state data** and test it in a **Choice** state.\nThe branch is taken whatever the model asks for next."
    facts: [choice, stop]
  - id: agentic-ai-031
    q: A single Step Functions execution runs an agent loop for thousands of turns. Is a Standard workflow's one-year duration enough to hold it?
    a: "Not necessarily. History stops at **25,000 events**, and an execution still running there fails.\nSplit the work into new or child executions."
    trap: true
    facts: [history, standard]
  - id: agentic-ai-032
    q: A model-driven loop on Step Functions must pause for a manager through a callback task token. Can it be an Express workflow?
    a: "No. Express workflows do not support the callback pattern and end within five minutes.\nUse a **Standard** workflow."
    trap: true
    facts: [express, standard]
  - id: agentic-ai-033
    q: A short model loop on Step Functions runs at very high volume, finishes in seconds and waits for no one. Standard or Express?
    a: "**Express**.\nIt suits high volume and runs up to five minutes."
    facts: [express]
  - id: agentic-ai-034
    q: A workflow has one open-ended step, and the team does not want to build the model and tool loop in states. What can Step Functions call for that step?
    a: "An **AgentCore harness**.\nIt runs the loop itself. The task waits for the reply for at most 15 minutes."
    facts: [harness]
  - id: agentic-ai-035
    q: A draft from a model on Amazon Bedrock is critiqued and rewritten in a loop. What two rules end it?
    a: "A **hard cap** on revision passes and an early exit when the critic reports that no revision is needed."
    facts: [reflect]
  - id: agentic-ai-122
    q: "A Step Functions workflow merges a template and tool results into an Amazon Bedrock InvokeModel request. Does Step Functions catch a malformed Body?"
    a: "No. Step Functions does **not validate** `Body`.\nCheck the final request in a state right before the model call."
    trap: true
    facts: [body-check]
  - id: agentic-ai-123
    q: "An auditor wants to see each tool call of an AgentCore harness that a Step Functions task invoked. Is the task output enough?"
    a: "No. It holds only the **text of the final message**.\nTool use is in the CloudWatch traces of the agent."
    trap: true
    facts: [harness-text]
  - id: agentic-ai-124
    q: "A Step Functions prompt chain must check the text between two model calls. Which call can do it without a Lambda function?"
    a: "**ApplyGuardrail** through the AWS SDK integration.\nA Choice state can then stop the chain."
    facts: [guardrail-step, choice]
---
An agent's loop can live in code inside a framework, or in a state machine where each turn is a visible state. The second form suits teams that must see, retry, limit or approve each step.

### How it works

1. A task state calls the model.
2. A Choice state reads why it stopped. A tool request goes on to the tools; a final answer ends the loop.
3. Tool states run each request, more than one when the model asks for several.
4. The results are appended to the conversation and the turn counter goes up.
5. A second Choice state ends the loop when the counter or a token total passes its limit.

```
model -> Choice -> tools -> append -> limit? -> model
```

| Shape | When it fits | Weak point |
|---|---|---|
| ReAct | Next step depends on the last result | Length is not known ahead |
| Plan-then-execute | Steps can be listed first | Fits poorly when results change the plan |
| Reflection | Quality needs a critic | Each pass adds calls |

| Host of the loop | When it fits |
|---|---|
| Agent framework or harness | Open tasks |
| Standard workflow | Audit, waits, approvals, per-step retries |
| Express workflow | Short, high-volume loops |

### Exam cues

- If the question says the next step depends on each tool result, think ReAct.
- If the question says bound the steps before running them, think plan-then-execute.
- If the question says every step must be auditable or approved, think a Standard workflow, because it keeps history and supports callbacks.
- If the question says the loop must stop at a limit, think a counter and a Choice state, not an instruction in the prompt.
- If the question says large prompts fail between states, think S3 references.
- If the question says audit each tool call, think tool states in the workflow, because a harness task returns only the final text.

### Remember

- State data limit: 256 KiB.
- History limit: 25,000 entries per execution.
- Express: five minutes, no callback.
- Step Functions does not check the model request `Body`.

> **Trap:** A prompt that says "stop after five steps" is a request to the model. A Choice state on a counter is a limit.
