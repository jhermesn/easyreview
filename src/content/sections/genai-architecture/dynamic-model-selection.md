---
title: Changing models without code changes
level: professional
order: 30
facts:
  - id: appconfig-ai
    text: With AWS AppConfig you can switch the model provider or version, tune inference settings and change prompts with no new code deployment, and a monitoring alarm can trigger an automatic rollback.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html
  - id: agent-cache
    text: The AppConfig Agent Lambda extension keeps a local cache of the configuration and checks for newer data according to the poll interval.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-integration-lambda-extensions-how-it-works.html
  - id: envvar-version
    text: Lambda environment variables are part of the version-specific configuration and are locked when a version is published.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html
  - id: converse-one
    text: The Converse API gives one interface for models that support messages, and parameters unique to a model go in additionalModelRequestFields.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: router-types
    text: The AWS routing guidance describes LLM-assisted routing with a classifier model, semantic routing by embedding similarity and a hybrid of both.
    source: https://aws.amazon.com/blogs/machine-learning/multi-llm-routing-strategies-for-generative-ai-applications-on-aws/
  - id: classifier-cost
    text: A classifier model for routing can handle fine distinctions but adds cost and latency.
    source: https://aws.amazon.com/blogs/machine-learning/multi-llm-routing-strategies-for-generative-ai-applications-on-aws/
  - id: choice-state
    text: A Step Functions Choice state adds conditional logic that sends the execution down one of several branches.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-choice.html
  - id: routing-rules
    text: API Gateway routing rules on a REST API custom domain choose an API stage from conditions on request headers and base paths.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-routing-rules.html
  - id: env-isolated
    text: A Lambda function runs in isolated execution environments, so state kept in one is not a shared store for the others.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
  - id: secrets-keys
    text: Secrets Manager stores, rotates and serves secrets such as API keys, so they are not hard-coded in the application.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
  - id: evaluate-switch
    text: In production, every change to a model configuration should run the evaluation suite before it reaches users.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: static
    text: "With static routing, the interface has a separate component for each task, and each one is tied to a chosen model, so picking the task already decides the model."
    source: https://aws.amazon.com/blogs/machine-learning/multi-llm-routing-strategies-for-generative-ai-applications-on-aws/
cards:
  - id: genai-architecture-019
    q: An AWS Lambda function calls Amazon Bedrock, and operators must switch the model ID gradually and undo it if errors rise, without a release. Where should the model ID live?
    a: "In **AWS AppConfig**.\nIt changes behavior without redeploying and can roll back on an alarm."
    facts: [appconfig-ai]
  - id: genai-architecture-020
    q: A Lambda function reads its Amazon Bedrock model settings from AWS AppConfig on every request. How can it avoid a service call each time?
    a: "Add the **AppConfig Agent extension**.\nIt serves a local cache and polls for newer data."
    facts: [agent-cache]
  - id: genai-architecture-021
    q: A team keeps an Amazon Bedrock model ID in a Lambda environment variable and calls production through a published version. Does editing the variable change that version?
    a: "**No**. Variables are **locked** when a version is published.\nThe change needs a new version."
    facts: [envvar-version]
    trap: true
  - id: genai-architecture-022
    q: An application switches between Amazon Bedrock models by configuration, and one model needs a parameter the others lack. Must the code move to InvokeModel?
    a: "No. Keep **Converse** and pass it in `additionalModelRequestFields`.\nHandle per-model differences in one small adapter."
    facts: [converse-one]
  - id: genai-architecture-023
    q: Requests to Amazon Bedrock fall into a few broad topics, and new topics are added often. Which routing method avoids training a classifier for each change?
    a: "**Semantic routing**: compare the prompt's embedding with example prompts.\nA classifier model suits finer distinctions but adds cost and latency."
    facts: [router-types, classifier-cost]
  - id: genai-architecture-024
    q: Auditors want to see which branch chose each Amazon Bedrock model in a multi-step workflow. Where should the routing logic go?
    a: "In a **Step Functions Choice** state.\nThe branches are explicit in the workflow."
    facts: [choice-state]
  - id: genai-architecture-025
    q: Amazon API Gateway routing rules send requests to different model back ends. Can they choose by what the prompt is about?
    a: "**No**. The rules match **headers and base paths**.\nContent routing needs code or a classifier."
    facts: [routing-rules]
    trap: true
  - id: genai-architecture-026
    q: Lambda functions route between Amazon Bedrock models by recent error rate, and each keeps its own counters in memory. What is wrong?
    a: "Environments are **isolated**, so each sees only its own calls.\nKeep shared health data in a store such as DynamoDB."
    facts: [env-isolated]
  - id: genai-architecture-027
    q: A router on AWS also sends requests to a model provider outside AWS. Where should the provider's API key be kept?
    a: "In **Secrets Manager**, read at run time.\nIt can be rotated and stays out of code."
    facts: [secrets-keys]
  - id: genai-architecture-028
    q: The model ID of an Amazon Bedrock application is configuration, so a new model can be set in minutes. Is it safe to switch at once in production?
    a: "**No**. Run the **evaluation suite** on the new model first.\nThe switch is technical and quality is not automatic."
    facts: [evaluate-switch]
    trap: true
  - id: genai-architecture-069
    q: "Images always go to one Amazon Bedrock model and text files to another. Should a classifier model make this choice?"
    a: "No. The rule is known, so use **static routing** in code.\nA classifier adds cost and delay and pays off only for ambiguous requests."
    trap: true
    facts: [static, classifier-cost]
---
Model selection as configuration lets operators change which model, parameters and prompt version an application uses without releasing code. A guardrail version can be kept in the same configuration.

### How it works

1. Keep model ID, parameters, prompt version and guardrail version as configuration.
2. The function reads it through a local cache.
3. An adapter builds the request and handles what differs between models.
4. A route picks the entry: a fixed table by use case, the content of the request, or measured latency, errors and cost.
5. A new model is evaluated, then released gradually.

| Route by | Fits | Watch out |
| --- | --- | --- |
| Table per use case | Known, stable use cases | Does not react to content |
| Rules or classifier | Mixed requests on one entry point | A classifier model adds latency and cost |
| Recent metrics | Latency or cost that changes | Needs shared state |

### Exam cues

- If the question says change the model without deploying, think AppConfig.
- If it says gradual release with automatic rollback, think AppConfig rather than an environment variable.
- If it says the target follows from file type or task, think a static rule in code, because there is nothing to classify.
- If it says one request format for many models, think Converse.
- If it says visible routing in a workflow, think Step Functions Choice. If it says lowest added latency, think code in one function.
- If it says route by path or header, think API Gateway, which does not read meaning from the prompt.

A provider outside AWS also brings network exit and data terms into the decision.

### Remember

- Published Lambda versions keep their environment variables.
- Lambda environments do not share memory.
- Test the prompt on every model in the table.

> **Trap:** One API format does not mean one behavior. Support for system prompts, tools and limits still differs by model.
