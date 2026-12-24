---
title: Governing prompts
level: professional
order: 60
facts:
  - id: gov-lifecycle
    text: AWS guidance promotes proven prompts to stable versioned artifacts, and later changes pass a formal review such as a pull request and the automated evaluations before production.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: gov-repo
    text: A prompt registry decoupled from application code can range from a Git repository with YAML or JSON files to a central store.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-prompt-lifecycle.html
  - id: gov-approval
    text: A CodePipeline manual approval action stops the execution until someone approves or rejects it.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
  - id: gov-token
    text: A Step Functions task with a task token pauses the workflow until the token is returned.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
  - id: gov-iam
    text: The IAM actions GetPrompt and RenderPrompt can be scoped to prompt and prompt version resources and filtered by resource tags.
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonbedrock.html
  - id: gov-cfn
    text: CloudFormation can create Bedrock prompts and prompt versions.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrock-promptversion.html
  - id: gov-trail
    text: CloudTrail records who made a Bedrock request, from which IP address and when; control plane operations are logged as management events.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html
  - id: gov-logging
    text: Model invocation logging is off by default; when on, it records the caller identity and request and response bodies in CloudWatch Logs or Amazon S3.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: gov-metadata
    text: The requestMetadata field of an invocation log is supplied by the caller and appears only when the caller sends it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: gov-lock
    text: S3 Object Lock stores object versions in a write-once-read-many model, preventing deletion or overwrite for a period or indefinitely, and needs S3 Versioning.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
  - id: gov-versioning
    text: S3 Versioning keeps multiple variants of an object in the same bucket, so earlier versions can be recovered.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html
cards:
  - id: prompt-engineering-048
    q: Bedrock Prompt management keeps versions. A release also needs a sign-off before production uses a new version. Where do you put it?
    a: "In the release process: a **CodePipeline manual approval** or a **Step Functions task token** step before the production reference changes.\nA version is a snapshot, not an approval."
    trap: true
    facts: [gov-approval, gov-token]
  - id: prompt-engineering-049
    q: An application role must run only the approved Amazon Bedrock prompts. How do you enforce it?
    a: "Allow `bedrock:RenderPrompt` only on the approved prompt version ARNs, or by resource tag."
    facts: [gov-iam]
  - id: prompt-engineering-050
    q: Prompt changes need line-by-line review and the same history in every AWS account. How should prompts be managed?
    a: "**Prompts as code**: text in Git, reviewed by pull request and deployed with CloudFormation.\nEach account gets the same reviewed definition."
    facts: [gov-repo, gov-cfn, gov-lifecycle]
  - id: prompt-engineering-051
    q: An audit asks who changed a Bedrock prompt and, separately, what text was sent to the model. Which two records answer this?
    a: "**CloudTrail** for who changed it, **model invocation logs** for what was sent.\nTurn invocation logging on first, because it is off by default."
    facts: [gov-trail, gov-logging]
  - id: prompt-engineering-052
    q: Bedrock invocation logs must be kept for years with no one able to delete them early. What should store them?
    a: "An **S3** bucket with **Object Lock**.\nIt gives write-once-read-many protection for the period you set."
    facts: [gov-lock, gov-logging]
  - id: prompt-engineering-053
    q: A team tags each Bedrock call with a prompt name in `requestMetadata` and treats it as proof that approved prompts were used. Is it proof?
    a: "No. The caller supplies that field.\nEnforce with IAM on the prompt ARN and use the metadata only for reporting."
    trap: true
    facts: [gov-metadata, gov-iam]
  - id: prompt-engineering-054
    q: A production prompt version causes wrong answers. Should the rollback wait for the same approval as a new text?
    a: "No, if policy allows it: return to the earlier **approved** version at once.\nThat version already passed review. New text goes through the full process."
    facts: [gov-lifecycle]
  - id: prompt-engineering-055
    q: A team keeps very large prompt templates for a non-Bedrock model in S3. What does it get from S3, and what must it build?
    a: "S3 Versioning keeps history. Variable filling and prompt testing are the team's job.\nPrompt management provides variables and versions for Bedrock prompts."
    facts: [gov-versioning, gov-repo]
---
Prompts change the behavior of a system as much as code does. Governance means that every text in production has an owner, a review, a version and a record of who released it.

### How it works

1. An author edits the draft.
2. Automated tests run on the draft.
3. A reviewer checks the change.
4. A version is created.
5. A person approves it, in a pipeline or a workflow.
6. The production reference moves to the new version.
7. Old prompts are retired when nothing calls them.

| Control | Answers |
|---|---|
| IAM on prompt actions and ARNs | Who may edit, publish and run |
| Pipeline approval or task token | Who signed off |
| CloudTrail | Who changed what, and when |
| Invocation logs | What was sent and returned |
| Object Lock | Can the evidence be altered |

Keep one prompt registry for the organization or one per business domain, and tag each prompt with owner, use case and risk level. Tags also work in IAM conditions.

Set two paths in advance. Going back to an earlier approved version is an emergency action. Releasing new wording is a normal change.

### Exam cues

- If the question says approval before a prompt goes live, think a pipeline or workflow gate, because a version alone approves nothing.
- If the question says application may use only approved prompts, think IAM on prompt ARNs.
- If the question says history and review across accounts, think prompts as code.
- If the question says immutable long term evidence, think S3 Object Lock.

### Remember

- Versions give history; approval is a separate step you build.
- Invocation logging is off by default.

> **Trap:** A naming rule or a log field is not an access control. Deny at IAM what must not run.
