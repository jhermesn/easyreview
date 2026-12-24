---
title: Red teaming and misuse detection
level: professional
order: 140
facts:
  - id: attack-kinds
    text: Common prompt injection attacks include persona switches, extracting the prompt template or history, mixing languages and escape characters, obfuscated wording and encoded input such as base64.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/llm-prompt-engineering-best-practices/common-attacks.html
  - id: suites
    text: Adversarial test suites should run on each configuration change or release with both benign and malicious cases, against baselines such as detection rate and false positive thresholds.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/best-practices-input-validation.html
  - id: multi-turn
    text: Separate test suites should cover risk scenarios such as multi-turn attacks, context poisoning and prompt propagation between agents.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/best-practices-input-validation.html
  - id: pipeline
    text: A generative AI delivery pipeline can run automated red teaming against the whole application, checking for prompt injection, PII exposure and system prompt extraction.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: manual
    text: AWS advises continuous automated scanning plus scheduled human-led red team exercises that explore new scenarios, with findings tracked to remediation.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec07-bp05.html
  - id: languages
    text: The Classic guardrail safeguard tier supports English, French and Spanish, while the Standard tier has broader language support and detects prompt leakage.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-tiers.html
  - id: intervened
    text: Bedrock Guardrails publishes InvocationsIntervened to CloudWatch, with dimensions such as guardrail version, input or output and policy type.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-guardrails-cw-metrics.html
  - id: identity
    text: Each model invocation log record carries the caller's identity ARN, which Logs Insights queries can group by.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: metric-filter
    text: A CloudWatch Logs metric filter turns matching log data into a metric as the data arrives.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html
  - id: anomaly
    text: CloudWatch anomaly detection models a metric's normal range, including seasonality and trend, and alarms can use it instead of a fixed threshold.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html
  - id: alarm-event
    text: CloudWatch sends alarm state changes to EventBridge, where rules can take actions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html
  - id: aws-abuse
    text: Amazon Bedrock's automated abuse detection looks for violations of the AWS and model providers' terms and use policies.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/abuse-detection.html
cards:
  - id: ai-security-governance-142
    q: A team changes the prompt of an Amazon Bedrock application often. How should it check that attacks which failed before still fail?
    a: "Run a **versioned attack suite** in the pipeline on every change.\nFail the release when results fall below the baseline."
    facts: [suites, pipeline]
  - id: ai-security-governance-143
    q: An attack test for an Amazon Bedrock assistant only measures how many malicious prompts are blocked. What is missing?
    a: "**Benign cases** and a false positive limit.\nA filter that blocks everything would pass the test."
    trap: true
    facts: [suites]
  - id: ai-security-governance-144
    q: A guardrail passes all adversarial tests when called alone through ApplyGuardrail. Is the Amazon Bedrock agent application tested?
    a: "No. Test the **whole application**, including tool use, retrieval and several turns."
    trap: true
    facts: [pipeline, multi-turn]
  - id: ai-security-governance-145
    q: An automated attack suite for a generative AI application has passed for months. Is manual red teaming still needed?
    a: "Yes. People explore **new scenarios** that the suite does not contain.\nTurn findings into fixes and test cases."
    facts: [manual]
  - id: ai-security-governance-146
    q: Amazon Bedrock Guardrails in the Classic tier protects a chatbot, and attackers switch to Portuguese. What should the team change and test?
    a: "Move to the **Standard tier** and add attacks in the languages users can type.\nClassic supports English, French and Spanish."
    facts: [languages, attack-kinds]
  - id: ai-security-governance-147
    q: A security team wants an alarm when Amazon Bedrock Guardrails blocks far more requests than is normal for the hour of day. What fits?
    a: "A CloudWatch **anomaly detection** alarm on `InvocationsIntervened`.\nIt learns the daily pattern, unlike a fixed threshold."
    facts: [intervened, anomaly]
  - id: ai-security-governance-148
    q: The Amazon Bedrock guardrail intervention metric rises. Which data shows which caller is behind the requests?
    a: "**Model invocation logs**, grouped by `identity.arn`.\nThe metric's dimensions do not identify the caller."
    trap: true
    facts: [identity, intervened]
  - id: ai-security-governance-149
    q: A CloudWatch alarm on repeated denied tool calls must automatically suspend the misbehaving user of an AI application. How is the action started?
    a: "An **EventBridge rule** on the alarm state change invokes a Lambda function that suspends the user."
    facts: [alarm-event]
  - id: ai-security-governance-150
    q: Amazon Bedrock runs automated abuse detection. Does it cover misuse of a company's own assistant, such as users probing for other customers' data?
    a: "No. It looks for **terms and use policy** violations.\nBuild your own signals for your application's rules."
    trap: true
    facts: [aws-abuse]
---
A model application changes with every prompt, model and guardrail edit, and attackers keep changing too. Test attacks like any other regression, and watch production for the ones the tests missed.

### How it works

1. Keep attack and benign cases as versioned test data.
2. Run them against the whole application on every change.
3. Schedule people to look for new kinds of attack.
4. Watch guardrail metrics, invocation logs and tool denials.
5. Alarm on unusual values and let automation limit the caller.
6. Add each incident to the suite.

| Signal | Tells you | Source |
|---|---|---|
| `InvocationsIntervened` | How often the guardrail acts | CloudWatch metric |
| Blocks or tokens per caller | Who is probing | Invocation logs, metric filters |
| Denied tool calls | Agent pushed past its rights | Application or policy logs |

### Exam cues

- If the question says every release must be checked, think attack suite in the pipeline.
- If the question says new attack techniques, think human-led red teaming.
- If the question says unusual rise with a daily pattern, think anomaly detection.
- If the question says which user, think logs, not metrics.

### Remember

- Test both attack success and false blocks.
- Classic tier: English, French, Spanish. Prompt leakage detection needs Standard.
- Bedrock abuse detection does not replace application monitoring.

> **Trap:** A tested guardrail is not a tested application. Tools and retrieval are part of the attack surface.
