---
title: Diagnosing prompt problems
level: professional
order: 90
facts:
  - id: dx-log
    text: Model invocation logging, off by default, records the request body sent to the model and the response body.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: dx-sections
    text: Delimited sections help a model tell the parts of a prompt apart and attend to each.
    source: https://docs.aws.amazon.com/nova/latest/nova2-userguide/prompting-bring-focus.html
  - id: dx-split
    text: When a model struggles with intricate logic, AWS advises decomposing the task into separate calls, for example with prompt chaining.
    source: https://docs.aws.amazon.com/nova/latest/userguide/prompting-general-tips.html
  - id: dx-temp
    text: A lower temperature leads to more deterministic responses.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html
  - id: dx-drift
    text: Model version changes and prompt edits can cause silent regressions.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/testing-and-validation.html
  - id: dx-emf
    text: The CloudWatch embedded metric format turns log events into custom metrics that can be alarmed on, while the detailed events stay searchable.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html
  - id: dx-annotations
    text: X-Ray indexes annotations, up to 50 per trace, for filter expressions; metadata is stored with the trace but not indexed.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
  - id: dx-insights
    text: CloudWatch Logs Insights discovers fields in JSON log events, up to 200 per event, so they can be queried.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html
  - id: dx-record
    text: AWS advises linking each prompt version to documentation of its purpose, the reason for the change and its evaluation metrics.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-prompt-lifecycle.html
cards:
  - id: prompt-engineering-072
    q: A Bedrock application suddenly answers as if it had no customer data, though the template is correct. What should you inspect first?
    a: "The **request body** in the model invocation log.\nIt shows what was really sent: empty values, wrong order, doubled history or missing context."
    facts: [dx-log]
  - id: prompt-engineering-073
    q: A model's reply to a Bedrock prompt contains the word "null" where a name should be. Is the model the likely cause?
    a: "No. Suspect the application filling the template.\nCheck the rendered request in the invocation log."
    trap: true
    facts: [dx-log]
  - id: prompt-engineering-074
    q: A model repeats the example from the prompt or follows text inside a pasted document. What fix targets this?
    a: "Put examples and data in **delimited sections** and say how to treat them.\nThe model is confusing data with instructions."
    facts: [dx-sections]
  - id: prompt-engineering-075
    q: One prompt asks a model to classify, extract, translate and draft, and often skips a step. What should change?
    a: "Split it into a **chain** of smaller calls.\nEach prompt then has one task and can be tested alone."
    facts: [dx-split]
  - id: prompt-engineering-076
    q: Answers got worse although nobody edited the prompt. What should you check?
    a: "The **model version**, the retrieved context and the mix of inputs.\nThe prompt is only one of the things that change."
    facts: [dx-drift, dx-log]
  - id: prompt-engineering-077
    q: A team must be warned when invalid JSON answers rise after a prompt release. What do you set up?
    a: "Validate each answer, emit a metric per prompt version (such as with **embedded metric format**) and add a CloudWatch **alarm**."
    facts: [dx-emf]
---
A bad answer has many possible causes: the template, the data, the model, the settings or the wording. Diagnosis starts from what the model actually received, not from what the code meant to send.

### How it works

1. Reproduce the case and read the request body in the invocation log.
2. Rule out template errors: unfilled braces, `null`, empty values, cut text, repeated history.
3. Check what else changed: model version, retrieved context, input mix.
4. Change the prompt for the symptom you see.
5. Rerun the test set and record the hypothesis, change and score.

| Symptom | Likely cause | Fix |
|---|---|---|
| Follows the example or document text | Data read as orders | Delimiters and a rule for data |
| Ignores a rule sometimes | Conflicting rules | State which wins |
| Skips parts of the task | Too many tasks | Chain smaller prompts |
| Vague or odd judgement | Vague words | Define them |
| Different answer each time | High sampling variety | Lower temperature, add examples, pin versions |
| Broken format | No hard constraint | Schema validation or structured outputs |

For tracing, put prompt ID, version and model in annotations, and token counts and sizes in metadata or metrics. Logs written as JSON can be queried by field in Logs Insights.

### Exam cues

- If the question says see exactly what was sent, think model invocation logging.
- If the question says filter traces by prompt version, think X-Ray annotations.
- If the question says alarm on format errors, think a custom metric from validation.

### Remember

- Invocation logging is off by default.
- X-Ray: 50 indexed annotations per trace.
- Logs Insights: up to 200 discovered fields from a JSON event.

> **Trap:** Rewriting the prompt before reading the rendered request can hide an application bug.
