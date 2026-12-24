---
title: Prompt routing and model cascades
level: associate
order: 40
facts:
  - id: router-endpoint
    text: Bedrock intelligent prompt routing is one serverless endpoint that predicts response quality for each request and routes between models of the same model family, to balance quality and cost.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
  - id: router-types
    text: Default prompt routers come preconfigured, while configured routers let you set the models, a fallback model and the routing criteria.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
  - id: quality-difference
    text: A configured router leaves the fallback model for the other one only when that model's predicted quality is better by more than the response quality difference you set.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
  - id: router-limits
    text: Intelligent prompt routing is optimized only for English prompts, takes exactly two models in a configured router, and cannot adjust to application-specific performance data.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
  - id: router-response
    text: The response from a prompt router says which model processed the request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
  - id: router-price
    text: Intelligent Prompt Routing is priced at 1 US dollar per 1,000 requests.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: throttle-cause
    text: A Bedrock ThrottlingException means the request exceeded an account quota, and AWS suggests retries with exponential backoff and, for sustained needs, more capacity or a quota increase.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
  - id: cascade
    text: AWS guidance for agents is to escalate a request from a small model to a more capable one on low confidence, a parsing error or an incomplete answer, limited to one step, and to log both decisions.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf02-bp02.html
  - id: per-token
    text: Managed models charge for input and output tokens, and larger models may cost more.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost01-bp01.html
  - id: classifier
    text: A routing step can use a classifier to read the intent or category of a query and send it to a specialized task or agent.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/workflow-for-routing.html
  - id: track-escalation
    text: AWS advises tracking the rate of escalation to the larger model and the quality signals of the models on the same dashboards.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf02-bp02.html
  - id: latency
    text: "Inference latency grows with model size, so sending light work to a smaller model shortens the response as well as lowering cost."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf02-bp02.html
cards:
  - id: genai-architecture-029
    q: A company wants cheaper answers for easy questions in Amazon Bedrock, choosing between two models of one family without writing routing logic. What fits?
    a: "**Intelligent prompt routing**.\nIt predicts quality for each request and picks the model."
    facts: [router-endpoint]
  - id: genai-architecture-030
    q: An Amazon Bedrock configured prompt router has a small fallback model and a response quality difference of 10 percent. When does it use the larger model?
    a: "Only when the larger model's **predicted quality is more than 10 percent better**."
    facts: [quality-difference]
  - id: genai-architecture-031
    q: An assistant serves mostly non-English prompts, and a team plans Amazon Bedrock intelligent prompt routing. What is the concern?
    a: "It is **optimized only for English** prompts.\nTest it, or route with your own logic."
    facts: [router-limits]
  - id: genai-architecture-032
    q: An application hits Amazon Bedrock throttling at peak. Does adding intelligent prompt routing solve it?
    a: "**No**. Routing is for quality and cost.\nThrottling means a quota was exceeded: back off, then add capacity or quota."
    facts: [router-endpoint, throttle-cause]
    trap: true
  - id: genai-architecture-033
    q: After enabling an Amazon Bedrock prompt router, a team must report how many requests went to each model. Where is the information?
    a: "In the **response**, which names the model used.\nRecord it for each request."
    facts: [router-response]
  - id: genai-architecture-034
    q: A small Amazon Bedrock model must return valid JSON, and only the requests where it fails may use a larger model. Which design fits?
    a: "A **cascade** built in the application or workflow.\nCheck the output, escalate once on failure and log both decisions."
    facts: [cascade]
  - id: genai-architecture-035
    q: An Amazon Bedrock cascade sends most requests on to the larger model after the small one. Does it still save money?
    a: "**Probably not**. An escalated request pays both calls.\nWatch the escalation rate and route hard requests directly."
    facts: [cascade, per-token, track-escalation]
    trap: true
  - id: genai-architecture-036
    q: A support front door on AWS must send billing questions and technical questions to different specialized agents. What comes first in the flow?
    a: "A **classifier** that reads the intent and routes the query."
    facts: [classifier]
  - id: genai-architecture-073
    q: "Does routing easy prompts to a small Amazon Bedrock model help only with cost?"
    a: "No. Smaller models usually answer **faster** too.\nCount the time of the routing step, because it reduces the gain."
    trap: true
    facts: [latency]
---
Routing picks a model before the call. A cascade tries a cheaper model first and escalates when the answer is not good enough. Both aim to avoid paying a large model for easy work.

### How it works

1. **Prompt router:** you call one endpoint, Bedrock predicts the quality of each model and forwards the request.
2. **Own router:** rules or a classifier decide the destination, such as a small model or a specialized agent.
3. **Cascade:** call the small model, check the result, then call the larger model only if the check fails.

| Approach | Decides | Fits |
| --- | --- | --- |
| Intelligent prompt routing | Before the call, by predicted quality | Two models of one family, English, little code |
| Classifier or rules | Before the call, by your categories | Many destinations or your own logic |
| Cascade | After a first answer, by a check | A clear test for failure |

### Exam cues

- If the question says managed routing between models of one family with no custom logic, think intelligent prompt routing.
- If it says route by business category, or across different kinds of targets, think your own router.
- If it says escalate only failed answers, think cascade.
- If it says throttling, think backoff, cross-Region inference or quota, not routing.

A known question can also be answered from a cache with no model call.

### Remember

- A configured router has two models and one is the fallback.
- English prompts only.
- 1 US dollar per 1,000 routed requests.
- Limit escalation to one step.
- Smaller model: lower cost and shorter latency.

> **Trap:** Intelligent prompt routing does not try a model, judge the answer and retry. It predicts and sends each request to one model.
