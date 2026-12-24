---
title: Decision logs and compliance evidence
level: professional
order: 150
facts:
  - id: auto-fields
    text: Amazon Bedrock fills model invocation log records itself, including the caller's identity; requestMetadata is the only field the caller supplies.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: metadata-query
    text: Request metadata appears in model invocation logs, where queries can filter and group by keys such as user or team.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-request-metadata.html
  - id: athena
    text: Amazon Athena queries data in Amazon S3 with standard SQL.
    source: https://docs.aws.amazon.com/athena/latest/ug/what-is.html
  - id: lock
    text: S3 Object Lock in compliance mode stops every user, including the root user, from deleting a protected object version before its retention ends.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
  - id: expire
    text: An S3 Lifecycle rule can expire objects, and Amazon S3 deletes expired objects for you.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html
  - id: am-closed
    text: AWS Audit Manager is in maintenance mode and, from April 30, 2026, cannot be set up in new accounts; existing setups keep working.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html
  - id: am-framework
    text: Audit Manager's AWS generative AI best practices framework v2 collects evidence for Amazon Bedrock and SageMaker AI implementations.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/aws-generative-ai-best-practices.html
  - id: config-evidence
    text: AWS points to Config conformance packs as an alternative, and their evidence is narrower, since AWS Config records configuration items and does not collect CloudTrail logs or make API calls.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html
  - id: pack
    text: A conformance pack is a set of AWS Config rules and remediation actions deployed as one unit, to an account or across an organization.
    source: https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html
  - id: lake-closed
    text: AWS CloudTrail Lake has been closed to new customers since May 31, 2026.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html
  - id: lens
    text: The Well-Architected Generative AI Lens extends the framework to review generative AI workloads.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html
  - id: separation
    text: AWS recommends separate IAM roles for distinct tasks, such as the prompt engineer who builds an agentic workflow and the security engineer who creates its service role.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gensec05-bp01.html
cards:
  - id: ai-security-governance-151
    q: An auditor asks which tenant and prompt version produced each Amazon Bedrock answer, but the invocation logs show only the IAM role. What should the application add?
    a: "**requestMetadata** with keys such as tenant and prompt version.\nThe log fills identity itself but knows nothing of your application's context."
    facts: [auto-fields, metadata-query]
  - id: ai-security-governance-152
    q: Years of AI decision records sit as JSON in Amazon S3, and auditors need occasional SQL questions answered. What fits?
    a: "**Amazon Athena** over the S3 data."
    facts: [athena]
  - id: ai-security-governance-153
    q: AI decision records must be kept for years with no possible deletion, while raw prompts with personal data must disappear after a short time. How should S3 be set up?
    a: "Separate data by class. **Object Lock compliance mode** for the records, a **Lifecycle expiration** rule for raw prompts.\nLocked data cannot be removed early."
    facts: [lock, expire]
  - id: ai-security-governance-154
    q: A company that never used AWS Audit Manager needs detective compliance evidence for its AI workloads across an organization. What should it deploy?
    a: "**AWS Config conformance packs**.\nAudit Manager cannot be set up in new accounts."
    trap: true
    facts: [am-closed, config-evidence, pack]
  - id: ai-security-governance-155
    q: Does an AWS Config conformance pack collect the same evidence as AWS Audit Manager did?
    a: "No. It records **configuration compliance** only.\nLogs and API call evidence must be gathered separately."
    trap: true
    facts: [config-evidence]
  - id: ai-security-governance-156
    q: A team new to AWS CloudTrail wants to run SQL on AI API audit events in 2026. Should it design around CloudTrail Lake?
    a: "No. CloudTrail Lake is **closed to new customers**.\nDeliver a trail to S3 and query it with Athena."
    trap: true
    facts: [lake-closed, athena]
  - id: ai-security-governance-157
    q: A team wants a structured set of review questions for a generative AI workload on AWS. What should it use?
    a: "The **Well-Architected Generative AI Lens**."
    facts: [lens]
  - id: ai-security-governance-158
    q: One IAM role lets a developer both build an Amazon Bedrock agent workflow and define the agent's permissions. What should change?
    a: "Split the duties into **separate roles** for the builder and the person who creates the service role."
    facts: [separation]
---
An auditor asks why a particular answer was given and who allowed it. You can answer only if each request leaves a record that links the caller, the versions in use and the outcome.

### How it works

1. Log each request with its ID, caller, tenant, model, prompt and guardrail versions, sources and reviewer action.
2. Keep records in S3 as structured data and query them with Athena.
3. Set retention by data class: locked for required records, expiring for raw personal data.
4. Collect configuration evidence with conformance packs.
5. Review the workload with the Generative AI Lens and turn gaps into work.

| Control type | Example |
|---|---|
| Preventive | SCPs and IAM conditions on model calls |
| Detective | Config rules and alarms |
| Corrective | Config remediation actions |

### Exam cues

- If the question says tie a log entry to a business user, think request metadata.
- If the question says nobody may delete, think Object Lock compliance mode.
- If the question says new setup for compliance evidence, think Config conformance packs, because Audit Manager takes no new accounts.
- If the question says existing Audit Manager customer, the generative AI framework is still valid.

### Remember

- Audit Manager: no new setups since April 30, 2026.
- CloudTrail Lake: closed to new customers since May 31, 2026.
- Conformance pack evidence covers configuration, not API activity.

> **Trap:** Long retention is not always safer. Raw prompts with personal data should expire.
