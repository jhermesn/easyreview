---
title: Bedrock Flows nodes, versions and aliases
level: associate
order: 40
facts:
  - id: flow-what
    text: Amazon Bedrock Flows builds workflows by connecting nodes, and expressions based on JsonPath define which part of the incoming data each node input takes.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-expressions.html
  - id: flow-logic
    text: Flow logic nodes include condition (branches, with the first true condition taking precedence), iterator and collector (process array items and gather the results) and DoWhile loop (repeat while a condition is true, at most 10 iterations by default).
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-nodes.html
  - id: flow-data
    text: Flow data nodes include prompt, knowledge base, agent, Lambda function, inline code, S3 storage, S3 retrieval and Lex.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-nodes.html
  - id: flow-prompt-node
    text: A prompt node can use a prompt from Prompt management or one defined inline, and can have a guardrail applied.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-nodes.html
  - id: flow-inline
    text: The inline code node, in preview in December 2026, runs Python 3.12 without internet access, with at most five per flow.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-nodes.html
  - id: flow-versions
    text: A flow has a working draft with a test alias; a version is an immutable snapshot, and applications call an alias that you can repoint to another version.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-deploy.html
  - id: flow-traces
    text: With tracing enabled, InvokeFlow returns each node's input and output with a time, and which conditions of a condition node were met.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-trace.html
  - id: flow-async
    text: InvokeFlow runs for at most one hour, while a flow execution (preview in December 2026) runs asynchronously for up to 24 hours, with up to five minutes per node.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-create-async.html
  - id: flow-async-inline
    text: Asynchronous flow execution does not support inline code nodes.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-nodes.html
  - id: flow-sfn-errors
    text: Step Functions can retry failed states and catch errors.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
  - id: flow-sfn-token
    text: A Step Functions task with a task token pauses the workflow until the token is returned, for example after an external process or a person responds.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
  - id: flow-expression
    text: Every input expression of a Bedrock Flows node must begin with $.data, which stands for the whole input that reaches the node.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-expressions.html
  - id: flow-scalar
    text: When the whole input of a Bedrock Flows node is a string, number or boolean, $.data is the only valid expression; field and index paths work on objects and arrays.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-expressions.html
  - id: flow-api
    text: The CreateFlow API takes a flow definition that lists the nodes and the connections between them, as an alternative to designing the flow in the console.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_CreateFlow.html
cards:
  - id: prompt-engineering-032
    q: A Bedrock flow must send complaints to one prompt and all other messages to another. Which node fits?
    a: "A **condition node**.\nIt sends data down the branch whose condition is true, with a default branch for the rest."
    facts: [flow-logic]
  - id: prompt-engineering-033
    q: A Bedrock flow receives a list of documents, summarizes each and needs one list of summaries. Which nodes fit?
    a: "An **iterator** and then a **collector**.\nThe iterator handles items one by one and the collector returns them as an array."
    facts: [flow-logic]
  - id: prompt-engineering-034
    q: A Bedrock flow should redraft a text until a check passes, without running forever. Which node fits, and what bounds it?
    a: "A **DoWhile loop** node with `maxIterations`.\nThe default is 10, and the body runs at least once."
    facts: [flow-logic]
  - id: prompt-engineering-035
    q: A new version of a Bedrock flow misbehaves in production. How do you return to the previous one without changing the application?
    a: "Repoint the **alias** to the earlier version.\nThe application keeps calling the same alias."
    facts: [flow-versions]
  - id: prompt-engineering-036
    q: A chain of prompts in a Bedrock flow returns a wrong final answer. How do you find the step that went wrong?
    a: "Enable the **trace**.\nIt shows each node's input and output, and the conditions that were met."
    facts: [flow-traces]
  - id: prompt-engineering-037
    q: A Bedrock flow must check a model's output format before the next prompt, with code that calls a library over the internet. Is an inline code node right?
    a: "No. Use a **Lambda function node**.\nInline code has no internet access."
    trap: true
    facts: [flow-inline, flow-data]
  - id: prompt-engineering-038
    q: A Bedrock flow run can take several hours. Can a normal InvokeFlow call handle it?
    a: "No. InvokeFlow stops at one hour.\nStart a **flow execution**, which runs up to 24 hours."
    trap: true
    facts: [flow-async]
  - id: prompt-engineering-039
    q: A prompt chain needs retries on failed steps and a pause until a manager approves. Bedrock Flows or Step Functions?
    a: "**Step Functions**.\nIt retries and catches errors, and a task token pauses the run until someone answers."
    facts: [flow-sfn-errors, flow-sfn-token]
  - id: prompt-engineering-079
    q: "A Bedrock Flows node receives a plain string, and its input expression is `$.data.name`. Why does the flow fail, and what should the expression be?"
    a: "A string has no fields, so the only valid expression is **`$.data`**.\n- Send an object if the node needs a named field."
    trap: true
    facts: [flow-expression, flow-scalar]
  - id: prompt-engineering-080
    q: "A team wants to keep Amazon Bedrock flows in source control and create them from a pipeline, without the console builder. What does it use?"
    a: "The **CreateFlow** API, with a definition of nodes and connections."
    facts: [flow-api]
---
Some tasks need several steps: classify, retrieve, write, check. Amazon Bedrock Flows draws those steps as nodes linked together, so people who author prompts can see and change the chain.

### How it works

1. The input node receives the request.
2. Connections carry data to the next node, and expressions such as `$.data.name` pick the part it needs.
3. Logic nodes branch or repeat; data nodes call models and services.
4. The output node returns the result.
5. Publish a version, point an alias at it, and call the alias.

| Need | Node |
|---|---|
| Call a model | Prompt, with a managed or inline prompt |
| Branch | Condition |
| Work through a list | Iterator and collector |
| Repeat until good enough | DoWhile loop |
| Search documents | Knowledge base |
| Custom check or transform | Inline code, or Lambda |
| Read or write files | S3 retrieval, S3 storage |

A check placed between two prompt nodes, in a Lambda or inline code node, stops a badly formed answer from feeding the next step.

| Choose | When |
|---|---|
| Bedrock Flows | A visual chain of prompts, knowledge bases and a few services |
| Step Functions | Retries, error handling, waits, approvals and wider orchestration |

### Exam cues

- If the question says visual chain owned by prompt authors, think Bedrock Flows.
- If the question says release or roll back the chain without code changes, think versions behind an alias.
- If the question says which step failed, think flow trace.
- If the question says human approval in the middle, think Step Functions.

### Remember

- Expressions start with `$.data`. For a string, number or boolean input, nothing may follow it.
- Versions are immutable; aliases move.
- InvokeFlow: up to 1 hour. Flow execution: up to 24 hours, preview.
- Inline code: preview, Python only, not in async runs.

> **Trap:** The draft and its test alias are for testing. Point the application at your own alias of a version.
