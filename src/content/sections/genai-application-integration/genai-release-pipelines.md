---
title: "Release pipelines for generative AI"
level: professional
order: 70
facts:
  - id: everything-versioned
    text: "AWS guidance says infrastructure, prompts, RAG flows and agent tool settings must all be versioned, tested and deployed consistently across environments."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/cicd-and-automation.html#cicd-and-automation
  - id: iac-envs
    text: "The Generative AI Lens advises infrastructure as code through CI/CD, using the same templates with different parameters for each environment."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genops04-bp01.html#genops04-bp01
  - id: prompt-version-params
    text: "AWS advises that prompt template versions include hyperparameters or ranges, because they affect the output as the prompt does."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genops03-bp01.html#genops03-bp01
  - id: cfn-prompt
    text: "AWS::Bedrock::PromptVersion creates a static snapshot of a prompt, and a change to its properties replaces the resource."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrock-promptversion.html#aws-resource-bedrock-promptversion
  - id: cfn-guardrail
    text: "AWS::Bedrock::GuardrailVersion creates a snapshot of a guardrail configuration, and a change to its properties replaces the resource."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrock-guardrailversion.html#aws-resource-bedrock-guardrailversion
  - id: flow-alias
    text: "Bedrock flow versions are immutable, and an alias can be pointed back to a previous version to revert quickly."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-deploy.html#flows-deploy
  - id: runtime-endpoint
    text: "AgentCore Runtime versions are immutable; the DEFAULT endpoint moves to the latest one, while other endpoints change only when updated."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html#agent-runtime-versioning
  - id: pipeline-stages
    text: "A typical serverless AI pipeline runs build and lint, unit and prompt regression tests, template validation, integration tests, approval, deployment and a smoke test."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/cicd-and-automation.html#cicd-and-automation
  - id: ecr-scan
    text: "ECR enhanced scanning uses Amazon Inspector to continuously scan images for operating system and programming language package vulnerabilities."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html#image-scanning
  - id: access-per-account
    text: "Additional access that some Bedrock models require is determined per AWS account, so accounts in one organization can differ."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html#model-access
  - id: guardrail-metric
    text: "Bedrock Guardrails publishes CloudWatch metrics, including InvocationsIntervened for requests where the guardrail acted."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-guardrails-cw-metrics.html#monitoring-guardrails-cw-metrics
  - id: runtime-metrics
    text: "Bedrock publishes runtime metrics such as InputTokenCount, OutputTokenCount and InvocationThrottles."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html#monitoring-runtime-metrics
cards:
  - id: genai-application-integration-055
    q: "A release of a generative AI application changes the code, a prompt and the model settings. What should identify exactly what runs?"
    a: "One manifest in source control that lists code, prompt version, model ID, parameters, guardrail, index and tool schema versions."
    facts:
      - everything-versioned
      - prompt-version-params
  - id: genai-application-integration-056
    q: "A CloudFormation stack has an AWS::Bedrock::PromptVersion resource. The prompt is edited but the application still uses old text. What is needed?"
    a: "A new version snapshot, for example by changing a property so the resource is replaced, and pointing the application to it.\nA version does not follow the draft."
    trap: true
    facts:
      - cfn-prompt
  - id: genai-application-integration-057
    q: "A guardrail must be promoted through test to production with infrastructure as code. What should production reference?"
    a: "A guardrail version created with `AWS::Bedrock::GuardrailVersion`, not the working draft."
    facts:
      - cfn-guardrail
      - iac-envs
  - id: genai-application-integration-060
    q: "Tests with a real model are slow and cost tokens. How can a CI/CD pipeline still test every commit?"
    a: "Run static checks, unit tests with a fake model and a small prompt set per commit. Run the full evaluation before release."
    facts:
      - pipeline-stages
  - id: genai-application-integration-061
    q: "A model works in the development account, but production gets AccessDeniedException for it in the same organization. What should the pipeline check?"
    a: "Model access in each account. Additional access is granted per account."
    facts:
      - access-per-account
  - id: genai-application-integration-062
    q: "A canary of a new prompt has no errors and normal latency. Which signals also show whether it is worse?"
    a: "Guardrail intervention rate, format check failures, user feedback and token counts.\nAlarm on them and roll back."
    facts:
      - guardrail-metric
      - runtime-metrics
---

A generative AI release is a set of parts that change the output: code, prompt version, model ID, parameters, guardrail version, index version and tool schema. The pipeline versions, tests and rolls them back together.

### How it works

1. Write the set in one manifest and create versions with infrastructure as code.
2. Run static checks and a secrets scan, then unit tests with a fake model.
3. Deploy to a test account and run evaluation and attack tests, then ask for approval.
4. Release to a canary and watch quality signals as well as errors.
5. Roll back by pointer: an alias, endpoint or configuration back to the earlier set.

A new index changes answers as much as new code, so give it the same gate. Scan images and dependencies as in any pipeline.

| Part | Rollback pointer |
| --- | --- |
| Flow | Alias |
| AgentCore Runtime agent | Named endpoint |
| Prompt and guardrail | Version number in configuration |

### Exam cues

- If the question says a change cannot be traced, think one versioned manifest.
- If the question says revert quickly, think alias or endpoint pointing to the earlier version.
- If the question says same setup in all environments, think IaC templates with parameters.
- If the question says canary with no errors but worse answers, think quality metrics and alarms.

### Remember

- Flow and AgentCore Runtime versions are immutable.
- AgentCore DEFAULT endpoint follows the latest version.
- Model access can differ by account.

> **Trap:** Editing a draft does not change the version that production uses, and a new version does nothing until something points to it.
