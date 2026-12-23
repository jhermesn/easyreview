---
title: A central GenAI gateway for many teams
level: professional
order: 220
facts:
  - id: authn
    text: A REST API in API Gateway can control callers with IAM permissions, Lambda authorizers, Cognito user pools or JWT authorizers.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-to-api.html
  - id: agentcore-gw
    text: Amazon Bedrock AgentCore Gateway is a managed entry point that connects agents to tools, other agents and models, with inbound authentication by JWT or IAM.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html
  - id: appconfig
    text: AWS AppConfig updates model providers, model versions and inference parameters without redeploying code, validates the data and can roll back on an alarm.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html
  - id: request-limits
    text: API Gateway usage plans limit requests per API key on a best-effort basis.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html
  - id: usage-field
    text: A Converse API response reports the input and output tokens that the call used.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html
  - id: counter
    text: DynamoDB UpdateItem can keep an atomic counter, which can overcount or undercount when a request is retried or fails, so a conditional update fits limits that must be exact.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html
  - id: aip
    text: An application inference profile carries cost allocation tags that reach Cost Explorer and the Cost and Usage Report for InvokeModel and Converse calls, and each profile is specific to one model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-application-inference-profiles.html
  - id: cross-account
    text: An identity in one account can reach resources in another by assuming a role that the other account lets it assume.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html
  - id: org-guardrail
    text: An AWS Organizations Amazon Bedrock policy enforces a guardrail on all model invocations in the organization, OUs or accounts it targets, and the guardrail must be shared with them.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html
  - id: logs
    text: Bedrock model invocation logging is off by default, and its CloudWatch Logs or S3 destination must be in the same account and Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: s3-replication
    text: S3 replication can copy objects such as logs to a bucket in another account.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html
  - id: streaming
    text: With response transfer mode STREAM, a REST API proxy integration sends the response as it is produced, for up to 15 minutes and past the 29-second limit.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html
  - id: queue
    text: Amazon SQS decouples producers from consumers.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html
  - id: backoff
    text: For Bedrock throttling and temporary capacity errors, AWS suggests retries with exponential backoff and random jitter.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
  - id: breaker
    text: A circuit breaker stops a caller from retrying a service that has repeatedly failed or timed out, and detects when it works again.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html
  - id: profiles
    text: A geographic cross-Region inference profile processes requests only in Regions of its geography, while a global profile can use any supported commercial Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
  - id: scp
    text: SCPs must allow every destination Region of a geographic inference profile, and for a global profile they must allow the requested Region value unspecified.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
diagrams:
  - id: genai-gateway
    title: Teams call one API, the models and their controls sit in a central account
    facts: [authn, appconfig, request-limits, usage-field, counter, aip, cross-account, org-guardrail, logs, s3-replication, streaming, queue, backoff, breaker, profiles]
    width: 1440
    height: 720
    groups:
      - { label: Team account, x: 20, y: 80, w: 200, h: 630, tone: neutral, icon: group-aws-account }
      - { label: Gateway account, x: 250, y: 10, w: 500, h: 700, tone: neutral, icon: group-aws-account }
      - { label: Model account, x: 840, y: 150, w: 390, h: 530, tone: neutral, icon: group-aws-account }
      - { label: Management, x: 1250, y: 10, w: 180, h: 150, tone: mgmt, icon: group-aws-account }
      - { label: Log archive, x: 1250, y: 350, w: 180, h: 150, tone: neutral, icon: group-aws-account }
    nodes:
      - { id: app, label: Team app, sub: JWT or IAM, x: 30, y: 220, w: 180, h: 86, tone: user, icon: res-generic-application }
      - { id: cb, label: Callback URL, sub: late results, x: 30, y: 600, w: 180, h: 86, tone: user, icon: res-client }
      - { id: api, label: API Gateway, sub: REST API, x: 270, y: 220, w: 180, h: 86, tone: integration, icon: api-gateway }
      - { id: ddb, label: Team usage, sub: tokens and circuit, x: 270, y: 50, w: 180, h: 86, tone: database, icon: dynamodb }
      - { id: cfg, label: AppConfig, sub: routing rules, x: 540, y: 50, w: 180, h: 86, tone: mgmt, icon: appconfig }
      - { id: router, label: Gateway function, sub: picks the model, x: 540, y: 220, w: 180, h: 86, tone: compute, icon: lambda }
      - { id: queue, label: SQS queue, sub: long jobs, x: 270, y: 420, w: 180, h: 86, tone: integration, icon: res-simple-queue-service-queue }
      - { id: worker, label: Worker, sub: calls back, x: 540, y: 420, w: 180, h: 86, tone: compute, icon: lambda }
      - { id: dlq, label: Dead-letter queue, x: 270, y: 600, w: 180, h: 86, tone: integration, icon: res-simple-queue-service-queue }
      - { id: role, label: Model role, sub: assumed, x: 860, y: 220, w: 180, h: 86, tone: security, icon: res-identity-access-management-role }
      - { id: guard, label: Guardrail, sub: enforced, x: 1040, y: 220, w: 170, h: 86, tone: security, icon: bedrock }
      - { id: prof, label: Team profile, sub: tagged, x: 860, y: 390, w: 180, h: 86, tone: integration, icon: bedrock, info: "An application inference profile per team and model." }
      - { id: bucket, label: Invocation logs, sub: encrypted bucket, x: 1070, y: 390, w: 150, h: 86, tone: storage, icon: simple-storage-service }
      - { id: rega, label: Model, sub: home Region, x: 860, y: 570, w: 170, h: 86, tone: integration, icon: bedrock }
      - { id: regb, label: Fallback model, sub: allowed Regions, x: 1050, y: 570, w: 170, h: 86, tone: integration, icon: bedrock }
      - { id: org, label: Organizations, sub: Bedrock policy, x: 1260, y: 50, w: 160, h: 86, tone: mgmt, icon: organizations }
      - { id: archive, label: Archive copy, x: 1260, y: 390, w: 160, h: 86, tone: storage, icon: simple-storage-service }
    edges:
      - { from: org, to: guard, step: 1 }
      - { from: app, to: api, step: 2 }
      - { from: api, to: router, step: 3 }
      - { from: router, to: cfg, step: 4 }
      - { from: router, to: ddb, step: 5 }
      - { from: router, to: role, step: 6 }
      - { from: role, to: prof, step: 7 }
      - { from: prof, to: rega, step: 7 }
      - { from: guard, to: prof, step: 8 }
      - { from: prof, to: bucket, step: 9 }
      - { from: bucket, to: archive, step: 9 }
      - { from: api, to: queue, step: 10, dashed: true }
      - { from: queue, to: worker, step: 10, dashed: true }
      - { from: worker, to: role, step: 11 }
      - { from: worker, to: cb, step: 11 }
      - { from: queue, to: dlq, step: 12, dashed: true }
      - { from: prof, to: regb, step: 13, dashed: true }
    steps:
      - "The management account enforces a shared guardrail through an Organizations Bedrock policy."
      - "A team calls the one API with its token or IAM credentials, and the usage plan limits its request rate."
      - "The API passes the call to the gateway function."
      - "The function reads from AppConfig which model, Region and settings this team uses."
      - "It checks the team's token budget and the circuit state before the call, and adds the tokens used afterwards."
      - "It assumes a role in the model account."
      - "The call goes through the team's application inference profile to the model, and a long answer streams back."
      - "The enforced guardrail screens the input and the output."
      - "Invocation logs land in an encrypted bucket in the same account and Region, and are replicated to the log archive."
      - "Work that can wait goes to a queue instead of holding a connection."
      - "A worker calls the model at its own pace and posts the result to the team's callback."
      - "Jobs that keep failing move to a dead-letter queue."
      - "On throttling the function backs off, and if failures repeat the circuit opens and it uses a fallback model within the allowed Regions."
cards:
  - id: reference-architectures-390
    q: "Many teams call Amazon Bedrock and the company wants to change which model a team uses without releasing the central gateway again. Where is the routing kept?"
    a: "In **AWS AppConfig**.\n- The model and parameters change without a deployment.\n- Validators and alarm rollback guard a bad change."
    facts: [appconfig]
  - id: reference-architectures-391
    q: "A central API in Amazon API Gateway serves models to many teams, each with a monthly token budget. Does a usage plan quota enforce it?"
    a: "No. A usage plan counts **requests**, on a best-effort basis.\n- Add up the tokens from each response in the gateway and check the team's budget."
    trap: true
    facts: [request-limits, usage-field]
  - id: reference-architectures-392
    q: "Several teams share one model in a central account, and finance needs Amazon Bedrock cost per team in Cost Explorer for Converse calls. What fits?"
    a: "An **application inference profile** per team, with cost allocation tags.\n- The gateway calls the model through the team's profile ARN."
    facts: [aip]
  - id: reference-architectures-393
    q: "A company wants one content guardrail on every Amazon Bedrock call in all its accounts, including calls that do not name a guardrail. What fits?"
    a: "An **Organizations Amazon Bedrock policy** that enforces the guardrail.\n- Share the guardrail with the accounts.\n- A check only in the gateway misses direct calls."
    trap: true
    facts: [org-guardrail]
  - id: reference-architectures-394
    q: "A central model gateway on AWS adds the tokens of each call to an Amazon DynamoDB atomic counter per team, and budgets must be a hard limit. Totals drift after network errors. What do you change?"
    a: "Use a **conditional update** for the budget.\nAn atomic counter can overcount or undercount when a request is retried or fails."
    facts: [counter, usage-field]
  - id: reference-architectures-395
    q: "A generative AI REST API in Amazon API Gateway hits the 29-second limit on long answers that users read as they appear. What changes?"
    a: "Set the proxy integration's response transfer mode to **STREAM**.\n- Data goes out as it is produced, for up to 15 minutes."
    facts: [streaming]
  - id: reference-architectures-396
    q: "A central model gateway on AWS gets bursts of large summaries that nobody waits for. They cause throttling of chat users. What design fits?"
    a: "Send the summaries through an **SQS queue** to a worker that calls back.\n- The queue decouples them from the burst, and the worker sets the pace."
    facts: [queue, backoff]
  - id: reference-architectures-397
    q: "A gateway keeps retrying an Amazon Bedrock model that has failed for several minutes, and threads pile up. Is more retries with backoff the fix?"
    a: "No. Add a **circuit breaker** and fail over while it is open.\n- Backoff suits brief errors. The breaker stops calls to a target that keeps failing."
    trap: true
    facts: [breaker, backoff]
  - id: reference-architectures-398
    q: "A European company must keep Amazon Bedrock processing inside the EU but wants more throughput than one Region. Its SCPs deny other Regions. What is needed?"
    a: "An **EU geographic inference profile**, with SCPs that allow **all** its destination Regions.\n- A global profile could process outside the EU."
    facts: [profiles, scp]
  - id: reference-architectures-399
    q: "Agents from several teams need one managed, authenticated entry point to tools and models. Which AgentCore service fits?"
    a: "**AgentCore Gateway**.\n- It accepts inbound JWT or IAM credentials.\n- It connects to tools, other agents and models."
    facts: [agentcore-gw]
---
Many teams want foundation models, and the company wants one place for access, limits, safety, cost and logs. The teams call a gateway. Only the gateway, through a role, reaches the model account.

### How it works

1. A guardrail is enforced across the organization.
2. A team calls the gateway with its identity.
3. The gateway reads routing rules, checks the team's budget and picks the model.
4. It assumes a role and calls through the team's inference profile.
5. Answers stream back, or long jobs go through a queue.
6. On errors it backs off, opens a circuit and falls back within the allowed Regions.

| Model access | When it fits |
|---|---|
| Central account behind a gateway | One point for limits, routing and logs |
| Direct SDK calls in each account | Fewer moving parts, controls come from organization policies |

| Profile | When it fits |
|---|---|
| Geographic | Processing must stay in a geography |
| Global | Any supported commercial Region is acceptable, lower cost |
| Application | Cost and usage per team |

| Front door | When it fits |
|---|---|
| API Gateway with a function | Your own routing and token budgets |
| AgentCore Gateway | Agent traffic to tools, agents and models |

### Exam cues

- If the question says change the model without redeploying, think AppConfig.
- If the question says cost per team for a shared model, think application inference profiles.
- If the question says guardrail on every call in every account, think an Organizations Bedrock policy.
- If the question says readers wait for long generated text behind a REST API, think response streaming, because the integration sends the text as it is produced and can run past the 29-second limit.
- If the question says repeated failures pile up, think circuit breaker with a fallback.

### Remember

- Usage plans count requests, not tokens.
- Invocation logs stay in the same account and Region first.
- Streaming through a REST API lasts up to 15 minutes.

> **Trap:** A fallback to another Region or a global profile can break a residency rule. The fallback list must stay inside the Regions that are allowed.
