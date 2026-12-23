---
title: Central AI logging in an organization
level: professional
order: 40
facts:
  - id: local
    text: Model invocation logging is configured for one account and Region and accepts only destinations in that same account and Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: stacksets
    text: StackSets with service-managed permissions deploys a template to organization accounts and Regions and can deploy automatically to accounts added later.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html
  - id: custom
    text: A CloudFormation custom resource runs your own provisioning logic for something that has no built-in resource type.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html
  - id: central
    text: CloudWatch Logs centralization rules replicate new log data from organization accounts and Regions into a central account.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs_Centralization.html
  - id: replicate
    text: S3 replication copies new objects to buckets in the same or another account and can gather logs of many accounts into one bucket.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html
  - id: actions
    text: IAM has separate actions to put, get and delete the Amazon Bedrock model invocation logging configuration.
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonbedrock.html
  - id: scp
    text: Service control policies set the maximum permissions available to IAM users and roles in the member accounts of an organization, and do not affect the management account.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: rules
    text: AWS Config custom rules can be written with Lambda functions or with Guard.
    source: https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html
  - id: trail
    text: CloudTrail records who made an Amazon Bedrock API request and when, and logs Converse and InvokeModel as management events.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html
  - id: correlate
    text: Request metadata can carry a session or trace identifier into the invocation log when individual calls need to be traced.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-request-metadata.html
  - id: unmask
    text: An account-wide data protection policy covers existing and future log groups, and viewing unmasked data needs the logs:Unmask permission.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
  - id: agentcore
    text: AgentCore does not set up log destinations for memory, gateway and built-in tool resources automatically.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
cards:
  - id: genai-observability-027
    q: An organization must have Amazon Bedrock invocation logging on in every account and Region, including accounts created later. How can it deploy this?
    a: |-
      **StackSets** with service-managed permissions and automatic deployment.
      A custom resource can make the logging API call where needed.
    facts: [local, stacksets, custom]
  - id: genai-observability-028
    q: Amazon Bedrock invocation logs written to S3 in many accounts must end up in one audit account. What copies them without custom code?
    a: |-
      **S3 replication** to a bucket in the audit account.
      Each account still logs to its own bucket first.
    facts: [local, replicate]
  - id: genai-observability-029
    q: "Administrators of member accounts must not turn off or change Amazon Bedrock model invocation logging. What enforces this across the organization?"
    a: "An **SCP** that denies the actions that put and delete the logging configuration.\nExempt the deployment role. An AWS Config rule only detects the change."
    trap: true
    facts: [scp, actions, rules]
  - id: genai-observability-030
    q: "A platform team must find accounts where Amazon Bedrock invocation logging is off, without blocking anything. What fits?"
    a: "An **AWS Config rule** with custom logic.\nIt reads the logging configuration and reports noncompliant accounts."
    facts: [rules, actions]
  - id: genai-observability-031
    q: An application calls Amazon Bedrock with one service role for all its users. An auditor needs each model call linked to the user's session. What should the team add?
    a: |-
      A **correlation ID** as request metadata, also written to the application log.
      CloudTrail shows the role, not the person behind the application.
    trap: true
    facts: [correlate, trail]
  - id: genai-observability-032
    q: Security staff must see that a log event happened, but only a few people may read the personal data in prompts stored in CloudWatch Logs. What fits?
    a: |-
      A **data protection policy**, with `logs:Unmask` for the few.
      Others see the events with sensitive values masked.
    facts: [unmask]
  - id: genai-observability-033
    q: A central logging standard enables CloudWatch Logs centralization, but an Amazon Bedrock AgentCore gateway has no logs in the central account. What was probably skipped?
    a: |-
      Configuring a **log delivery** for the gateway.
      AgentCore sets no destination for it, so there is nothing to copy.
    facts: [agentcore, central]
  - id: genai-observability-034
    q: An investigator has CloudTrail events for Amazon Bedrock and needs the prompt text of one call. Where is it?
    a: |-
      In the **model invocation log** of that account and Region, if it was on.
      CloudTrail tells who called and when.
    facts: [trail, local]
---
Each account and Region keeps its own AI logs. An organization needs one standard that turns logging on everywhere, brings copies together and limits who reads them.

### How it works

1. Deploy destinations and the logging configuration to every account and Region with StackSets.
2. Protect the configuration with an SCP, and detect gaps with a scheduled or Config check.
3. Copy to a central account: centralization rules for CloudWatch Logs, replication or subscription filters for other paths.
4. Join records by request ID and correlation ID.

| Source | Answers |
|---|---|
| CloudTrail | Who called, and when |
| Invocation log | What was asked and answered |
| Trace | Which path it took |
| Application log and feedback | Which user and session, and was it useful |

Include AgentCore in the same standard. It sets no log destination on its own for memory, gateway and built-in tool resources.

### Exam cues

- If the question says every account, including new ones, think StackSets with automatic deployment.
- If the question says nobody in a member account may disable, think SCP, because Config only reports.
- If the question says link a call to an end user, think a correlation ID in request metadata and the application log.
- If the question says hide prompt text from most readers, think data protection masking.

### Remember

- Logging destinations are always local to the account and Region.
- Centralization rules copy only new log data.
- Viewing masked data needs `logs:Unmask`.

> **Trap:** A central bucket cannot be the direct destination of another account's invocation logging.
