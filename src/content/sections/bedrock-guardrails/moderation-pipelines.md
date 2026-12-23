---
title: Moderation workflows around models
level: professional
order: 50
facts:
  - id: apigw
    text: "API Gateway REST APIs can check required parameters and a JSON schema on the request body, and reject bad requests with 400 before the backend is called."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html
  - id: waf
    text: "An AWS WAF rate-based rule counts incoming requests and limits sources that send them too fast."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html
  - id: comprehend
    text: "Amazon Comprehend offers toxicity detection with confidence scores, in English only, and PII detection and redaction."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/trust-safety.html
  - id: closed
    text: "Comprehend prompt safety classification has been closed to new customers since April 30, 2026; AWS points to Amazon Bedrock Guardrails as the alternative."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-availability-change.html
  - id: apply
    text: "ApplyGuardrail validates input or output text at any point of an application flow and returns whether the guardrail intervened."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html
  - id: token
    text: "A Step Functions task with waitForTaskToken pauses the workflow until the token is returned."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
  - id: errors
    text: "When a Step Functions state reports an error, the execution fails by default; Retry and Catch can change that, including for timeouts."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
  - id: closed-check
    text: "In Policy in Amazon Bedrock AgentCore, a guardrail check that cannot return a result, such as on a timeout, denies the request."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-guardrails-in-policies.html
  - id: mapping
    text: "API Gateway mapping templates transform request and response payloads with VTL, for example by passing on only selected fields."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html
  - id: config
    text: "AWS Config custom rules, written with Lambda or Guard, evaluate resource configurations against your own requirements."
    source: https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html
  - id: logs
    text: "Content blocked by guardrail policies appears as plain text in model invocation logs when those logs are enabled."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html
cards:
  - id: bedrock-guardrails-037
    q: A generative AI API built on API Gateway receives malformed bodies that reach Amazon Bedrock. What is the cheapest place to reject them?
    a: "API Gateway request validation with a JSON schema.\nThe request fails before any backend or model runs."
    facts: [apigw]
  - id: bedrock-guardrails-038
    q: A team wants AWS WAF in front of an Amazon Bedrock application. Which problem does a rate-based rule solve?
    a: "Clients sending requests too fast.\nIt counts requests; use a guardrail to judge prompt content."
    facts: [waf, apply]
  - id: bedrock-guardrails-039
    q: A new AWS account wants to classify prompts as safe or unsafe. Should it start with Amazon Comprehend prompt safety classification?
    a: "No. It is closed to new customers. Use Amazon Bedrock Guardrails."
    trap: true
    facts: [closed]
  - id: bedrock-guardrails-040
    q: A Step Functions workflow around an Amazon Bedrock model must wait for a human reviewer on flagged answers. Which pattern fits?
    a: "A task with **waitForTaskToken**. The reviewer's application returns the token to resume."
    facts: [token]
  - id: bedrock-guardrails-041
    q: A Step Functions moderation step that calls Amazon Bedrock ApplyGuardrail times out. How should a safety workflow react?
    a: "**Fail closed**: retry, then use Catch to route to a blocked response.\nNever route the error to the path that returns the answer."
    facts: [errors, apply]
  - id: bedrock-guardrails-042
    q: Can Amazon API Gateway mapping templates replace content moderation for an Amazon Bedrock API?
    a: "No. They reshape payloads, such as dropping fields. Judging meaning needs a guardrail or another classifier."
    trap: true
    facts: [mapping, apply]
  - id: bedrock-guardrails-043
    q: An auditor needs continuous checks that Lambda functions calling Amazon Bedrock are configured with the approved guardrail version. What AWS Config feature fits?
    a: "A **custom rule** (Lambda or Guard) that compares each function's setting with the approved version."
    facts: [config]
  - id: bedrock-guardrails-044
    q: A team enables Amazon Bedrock model invocation logging with a guardrail that blocks sensitive content. What is the risk?
    a: "Blocked content is stored as plain text in the logs.\nRestrict and encrypt them, or disable logging."
    trap: true
    facts: [logs]
---
A moderation workflow puts several checks around a model, because each sees a different kind of problem. Run cheap, certain checks first.

| Layer | Catches | Misses |
|---|---|---|
| AWS WAF | Excess request rates | Meaning of prompts |
| API Gateway validation | Missing fields, wrong schema | Harmful text |
| Amazon Comprehend | PII, toxic English text | Your business rules |
| Guardrail | Prompt attacks, topics, harmful content | A wrong price or an invalid order |
| Lambda code | Output schema, business rules | Subtle jailbreaks |

### How it works

1. Reject bad size and shape at the edge.
2. Check the input with a guardrail or Comprehend.
3. Call the model and check the output with a guardrail.
4. Validate schema and business rules in Lambda.
5. In Step Functions, branch on the result: allow, mask, block with a safe message, or wait for a reviewer.

Synchronous checks suit chat. Asynchronous checks suit user content that can stay hidden until it passes.

### Exam cues

- If the question says reject malformed requests early, think API Gateway request validation, because it returns 400 before the backend is called.
- If the question says throttle abusive clients, think AWS WAF rate-based rules, because they limit sources that send requests too fast.
- If the question says human review before release, think a Step Functions task token, because the workflow pauses until the token is returned.
- If the question says the check fails or times out, think deny, then retry, because content that was not checked must not pass.
- If the question says verify configuration continuously, think AWS Config custom rules, because they evaluate resources against your own requirements.

### Remember

- AgentCore guardrail checks fail closed.
- Comprehend prompt safety classification: closed to new customers since April 30, 2026.
- Store the decision (rule, score, action) without the raw sensitive text.

> **Trap:** One layer is not enough. A guardrail does not know your prices, and schema code does not detect jailbreaks well.
