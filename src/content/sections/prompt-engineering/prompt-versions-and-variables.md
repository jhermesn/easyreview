---
title: Prompt versions, variables and variants
level: associate
order: 30
facts:
  - id: pm-stored
    text: A prompt in Bedrock Prompt management can hold the message, a model or inference profile and its inference parameters and, for models that support the Converse API, a system prompt, earlier turns and tools.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-create.html
  - id: pm-variables
    text: A variable is written in double curly braces in the prompt message, and its value can be supplied when the model is invoked at run time.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-create.html
  - id: pm-variant
    text: A prompt variant is an alternative configuration of a prompt (message, model or inference settings); in the console you compare variants and saving one as the draft deletes the others.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-create.html
  - id: pm-version
    text: Saving a prompt creates a draft that you keep editing; a version is a snapshot of the draft that you create to use in your application.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html
  - id: pm-converse
    text: To run a managed prompt with Converse, you pass the prompt version ARN as modelId and the values in promptVariables.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html
  - id: pm-restrictions
    text: A Converse call that uses a managed prompt cannot include inferenceConfig, system, toolConfig or additionalModelRequestFields; messages you add are appended after those in the prompt.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-test.html
  - id: pm-render
    text: The bedrock:RenderPrompt permission is required to invoke a prompt from Prompt management.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-prereq.html
  - id: pm-actions
    text: Creating, updating, reading and versioning prompts are separate IAM actions, CreatePrompt, UpdatePrompt, GetPrompt and CreatePromptVersion, and can be limited to specific resources.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-prereq.html
  - id: pm-trail
    text: CloudTrail logs Bedrock control plane operations as management events by default; RenderPrompt is a data event that must be turned on for the AWS::Bedrock::Prompt resource type.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html
  - id: pm-cfn
    text: CloudFormation can create prompts with AWS::Bedrock::Prompt and versions with AWS::Bedrock::PromptVersion.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrock-promptversion.html
  - id: pm-config
    text: Parameter Store keeps named values such as resource identifiers, while AWS AppConfig adds validation, gradual rollout and automatic rollback on CloudWatch alarms.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html
  - id: pm-guardrail
    text: Amazon Bedrock Guardrails provides configurable safeguards that detect and filter undesirable content and protect sensitive information.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html
  - id: pm-compare
    text: The Bedrock console can compare two saved versions of a prompt side by side, highlight the fields that only one of them has, and run both with the same test variables.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-version-compare.html
cards:
  - id: prompt-engineering-024
    q: An application calls a Bedrock Prompt management prompt, and each request has a different product name. How is the name passed to Converse?
    a: "Define a `{{variable}}` in the prompt and send its value in `promptVariables`.\nThe prompt version ARN goes in `modelId`."
    facts: [pm-variables, pm-converse]
  - id: prompt-engineering-025
    q: A Converse call uses a Bedrock managed prompt and also sets a lower temperature in `inferenceConfig`. Is that a valid way to tune one call?
    a: "No. With a managed prompt, the request cannot include `inferenceConfig`.\nSet the value in the prompt and create a new version."
    trap: true
    facts: [pm-restrictions, pm-version]
  - id: prompt-engineering-026
    q: Production must not change when an author edits a prompt in Bedrock Prompt management. What should the application reference?
    a: "A **prompt version** ARN, not the draft.\nThe draft keeps changing, while a version is a snapshot."
    facts: [pm-version, pm-converse]
  - id: prompt-engineering-027
    q: An author wants to try the same Bedrock prompt with two models side by side before keeping one. Which Prompt management feature fits?
    a: "**Variants**.\nEach variant can change the message, model or inference settings. Saving one as the draft removes the others."
    facts: [pm-variant]
  - id: prompt-engineering-028
    q: A role can call foundation models but fails when it invokes a Bedrock managed prompt. Which permission is likely missing?
    a: "`bedrock:RenderPrompt`.\nInvoking a prompt from Prompt management needs it on top of the invoke permission."
    facts: [pm-render]
  - id: prompt-engineering-029
    q: An auditor wants to know who rendered a Bedrock managed prompt for model calls. Does a trail with default settings record this?
    a: "No. `RenderPrompt` is a **data event**.\nTurn on data events for `AWS::Bedrock::Prompt`. Changes to prompts are management events."
    trap: true
    facts: [pm-trail]
  - id: prompt-engineering-030
    q: Authors may edit Bedrock prompt drafts but must not publish them for production. Which IAM action should their role lack?
    a: "`bedrock:CreatePromptVersion`.\nEditing uses `bedrock:UpdatePrompt`, a separate action."
    facts: [pm-actions, pm-version]
  - id: prompt-engineering-031
    q: Each stage of an application must use its own Bedrock prompt version, with gradual rollout and automatic rollback on an alarm. Where should the version ARN live?
    a: "**AWS AppConfig**, one value per stage.\nParameter Store can hold the ARN, but it does not roll out gradually or revert on alarms."
    trap: true
    facts: [pm-config, pm-version]
  - id: prompt-engineering-081
    q: "Answers got worse after a new version of an Amazon Bedrock managed prompt. How do you see what changed and its effect without writing code?"
    a: "Use **Compare** on the two versions in Prompt management.\n- It highlights the differences and runs both with the same test values."
    facts: [pm-compare]
---
An application that carries its prompt text in code needs a deployment for every wording change. Bedrock Prompt management stores the prompt as a resource, so the code holds a reference (an ARN) and passes only the values that change.

### How it works

1. Write the prompt with variables such as `{{product}}`, and pick the model and settings.
2. Compare variants and save the best one as the draft.
3. Create a version from the draft.
4. Put the version ARN where each stage reads it, or define the prompt with CloudFormation in each account.
5. The application calls Converse with the ARN as `modelId` and fills `promptVariables`.
6. To find the cause of a bad release, compare the two versions in the console and run both on the same values.
7. To roll back, point to the earlier version ARN.

| Object | What it is | Use it for |
|---|---|---|
| Draft | The editable prompt | Authoring and tests |
| Variant | An alternative configuration | Side by side comparison |
| Version | A snapshot | Production |

| Job | Permission to grant |
|---|---|
| Author | `CreatePrompt`, `UpdatePrompt`, `GetPrompt` |
| Publisher | `CreatePromptVersion` |
| Application | `RenderPrompt` and model invocation |

Role instructions, company rules and output format belong in the prompt. Blocking harmful content and protecting sensitive data belong in a guardrail, which checks content instead of asking the model to behave.

### Exam cues

- If the question says change wording without redeploying code, think a managed prompt referenced by ARN.
- If the question says production must stay fixed while authors edit, think a prompt version.
- If the question says gradual rollout of a new prompt ARN, think AppConfig, because Parameter Store changes apply on the next read.
- If the question says block harmful content, think a guardrail, not more prompt text.

### Remember

- Variables use double curly braces.
- With a managed prompt, Converse takes no `system`, `inferenceConfig` or `toolConfig`.
- `RenderPrompt` is a data event in CloudTrail.

> **Trap:** A variant is not a version. Variants are for comparing; a version is what you release.
