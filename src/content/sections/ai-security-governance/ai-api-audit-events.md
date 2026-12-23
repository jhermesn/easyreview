---
title: Auditing AI API calls
level: associate
order: 110
facts:
  - id: mgmt-invoke
    text: CloudTrail logs InvokeModel, InvokeModelWithResponseStream, Converse and ConverseStream as management events, which are recorded by default.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html
  - id: data-ops
    text: InvokeAgent, InvokeFlow, Retrieve, RetrieveAndGenerate, ApplyGuardrail and RenderPrompt are CloudTrail data events, not logged by default, and are selected by resource type with advanced event selectors.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html
  - id: data-cost
    text: CloudTrail data events carry additional charges.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html
  - id: invocation-content
    text: Model invocation logging collects full request data, response data and metadata, and delivers them to CloudWatch Logs or S3 in the same account and Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: invocation-scope
    text: Model invocation logging covers only calls through the bedrock-runtime endpoint, so calls on bedrock-mantle are not captured.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: sm-data
    text: SageMaker AI InvokeEndpoint calls are CloudTrail data events that must be enabled, and they do not log the request parameters.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html
  - id: sm-mgmt
    text: CloudTrail records SageMaker AI control plane operations as management events.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html
  - id: agentcore-data
    text: Amazon Bedrock AgentCore Runtime activity is a CloudTrail data event resource type, AWS::BedrockAgentCore::Runtime.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html
  - id: agentcore-traces
    text: AgentCore stores the metrics, spans and logs it emits in Amazon CloudWatch.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html
  - id: digest
    text: CloudTrail log file integrity validation produces signed digest files that show whether a delivered log file was changed or deleted.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html
  - id: lock
    text: S3 Object Lock has two retention modes. In governance mode, users with the s3:BypassGovernanceRetention permission can still change the retention or delete a protected object version; in compliance mode, no user, including root, can delete it or shorten its retention period.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-retention-modes
  - id: events
    text: EventBridge rules can match API calls recorded by CloudTrail and start an automated response.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-service-event-cloudtrail.html
  - id: log-kms
    text: You can associate an AWS KMS key with a CloudWatch Logs log group, so its data is encrypted with that key instead of the default server-side encryption.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/encrypt-log-data-kms.html
  - id: log-mask
    text: A CloudWatch Logs data protection policy masks sensitive data in a log group, and only users with the logs:Unmask permission can see it.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
cards:
  - id: ai-security-governance-126
    q: A trail records management events only. Are calls to the Amazon Bedrock Converse API in it?
    a: "Yes. Converse and InvokeModel are **management events**.\nThey are not data events."
    trap: true
    facts: [mgmt-invoke]
  - id: ai-security-governance-127
    q: An auditor asks who called an Amazon Bedrock knowledge base with Retrieve, but the trail shows nothing. Why?
    a: "Retrieve is a **data event**, off by default.\nAdd an advanced event selector for the knowledge base resource type."
    facts: [data-ops]
  - id: ai-security-governance-128
    q: A compliance team needs the actual prompt and response text of Amazon Bedrock calls, not just who called. What should it enable?
    a: "**Model invocation logging** to CloudWatch Logs or S3.\nCloudTrail answers who and when; these logs hold the content."
    facts: [invocation-content, mgmt-invoke]
  - id: ai-security-governance-130
    q: A team turns on CloudTrail data events for a SageMaker AI endpoint to record the inputs sent to InvokeEndpoint. Will that work?
    a: "No. The event does not log the request parameters.\nCapture the content with endpoint data capture or application logs."
    trap: true
    facts: [sm-data]
  - id: ai-security-governance-131
    q: A security team wants CloudTrail records of each call to agents hosted on Amazon Bedrock AgentCore Runtime. What must it configure?
    a: "**Data events** for the AgentCore Runtime resource type."
    facts: [agentcore-data]
  - id: ai-security-governance-132
    q: Audit logs of AI calls in S3 must not be deletable by anyone, even the account root user, for a set period. What fits?
    a: "S3 **Object Lock in compliance mode**.\nLog file validation detects changes but does not prevent them."
    facts: [lock, digest]
  - id: ai-security-governance-133
    q: Someone changes the Amazon Bedrock invocation logging configuration, and it must be restored automatically. What starts the response?
    a: "An **EventBridge rule** on the CloudTrail API call, with an automation as its target."
    facts: [events]
  - id: ai-security-governance-166
    q: Amazon Bedrock invocation logs in CloudWatch Logs contain customer data that appears in prompts. How can operators keep using the logs without seeing that data?
    a: "Add a data protection policy to the log group. It masks the matched data for everyone without `logs:Unmask`.\nEncryption with a KMS key protects the stored logs, but does not hide fields from people who may read them."
    trap: true
    facts: [log-mask, log-kms, invocation-content]
---
An audit of an AI workload asks two questions: who did what, and what was said. CloudTrail answers the first, and content logs answer the second.

### How it works

1. A trail records management events, including model invocations on Bedrock.
2. Advanced event selectors add data events for agents, flows, knowledge bases, guardrails, prompts and endpoints.
3. Invocation logging keeps prompts and responses. Encrypt the destination with a KMS key, limit who can read it and mask sensitive fields with a log group data protection policy.
4. The trail bucket gets log file validation and Object Lock.
5. EventBridge rules react to risky changes.

| Activity | CloudTrail type |
|---|---|
| InvokeModel, Converse, streaming versions | Management |
| Agents, flows, knowledge base retrieval, ApplyGuardrail, RenderPrompt | Data |
| SageMaker AI InvokeEndpoint | Data, without request parameters |
| AgentCore Runtime activity | Data |

### Exam cues

- If the question says who invoked the model, think CloudTrail, because Bedrock invocations are management events, recorded by default.
- If the question says what the prompt was, think invocation logging, because CloudTrail does not hold the full request and response.
- If the question says hide personal data in logs that operators must read, think a CloudWatch Logs data protection policy, because it masks the data for users without `logs:Unmask`.
- If the question says agent or retrieval calls are missing, think data events, because these calls are not logged by default.
- If the question says nobody may delete the records, think Object Lock compliance mode, because in this mode not even root can delete them.

### Remember

- Data events cost extra, so select the resource types that matter.
- Invocation logs cover only the bedrock-runtime endpoint.

> **Trap:** Turning on data events does not record prompt text. For endpoints, capture content in the data path.
