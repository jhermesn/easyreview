---
title: Evaluating and releasing prompts, models and agents
level: professional
order: 250
facts:
  - id: gates
    text: "In a generative AI CI/CD pipeline, every change to code, a prompt or a model configuration should start a run that scores a versioned evaluation dataset with an LLM judge, fails below a quality threshold, and needs human approval before production."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: assertions
    text: "Because model output is not deterministic, end-to-end tests should check that the workflow completes, that the response is structurally correct (such as valid JSON) and that it is semantically relevant, not that it matches an exact sentence."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: versions
    text: "A prompt version in Bedrock Prompt management is a snapshot of the draft, created when you are ready to deploy it to production."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html
  - id: flow-alias
    text: "Bedrock flow versions are immutable; the application calls an alias, which can be pointed back to a previous version to revert quickly."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-deploy.html
  - id: alias-single
    text: "The routing configuration of a Bedrock flow alias holds exactly one flow version."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_CreateFlowAlias.html
  - id: agents-classic
    text: "Amazon Bedrock Agents, now Amazon Bedrock Agents Classic, no longer accepts new sign-ups; existing users can continue to use it."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-deploy.html
  - id: agentcore-ab
    text: "AgentCore A/B tests split live traffic between two variants through AgentCore Gateway and score sessions with online evaluations."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/ab-testing.html
  - id: agent-endpoints
    text: "Each update of an AgentCore Runtime creates an immutable version; the DEFAULT endpoint moves to the latest one, while other endpoints change version only when you update them."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html
  - id: judge
    text: "A Bedrock model evaluation job with a judge model uses a second LLM to score the responses and explain each score, and writes the full report to an S3 bucket."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html
  - id: rag-eval
    text: "A Bedrock RAG evaluation job is either retrieve only or retrieve and generate; some metrics, such as context coverage, need ground truth in the prompt dataset."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html
  - id: athena
    text: "Athena queries data directly in S3 with standard SQL, without servers to manage."
    source: https://docs.aws.amazon.com/athena/latest/ug/what-is.html
  - id: cross-account
    text: "A CodePipeline pipeline with actions in another account needs a customer managed KMS key for the artifacts and roles in the other account that it can assume."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html
  - id: approval
    text: "A CodePipeline manual approval action stops the execution; if nobody approves or rejects it within seven days, it counts as failed."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
  - id: weighted
    text: "A Lambda weighted alias splits traffic between at most two published versions of a function."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html
  - id: strategies
    text: "Shadow testing sends a copy of live traffic to the new version without showing its answers; A/B testing compares business metrics between user groups; a canary release serves a small group first and rolls back automatically when errors, latency, cost or AI quality degrade."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: synthetics
    text: "CloudWatch Synthetics canaries are scripts that run on a schedule and check availability and latency, even when there is no user traffic."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html
  - id: feedback
    text: "User feedback should be stored linked to the trace of the interaction, including prompt and model versions, so it can feed new evaluation sets."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-feedback.html
diagrams:
  - id: genai-evaluation-and-release-pipeline
    title: A prompt or agent change passes three gates, reaches production by weight and feeds failures back
    facts: [gates, assertions, versions, flow-alias, agent-endpoints, judge, rag-eval, athena, cross-account, approval, weighted, strategies, synthetics, feedback]
    width: 1290
    height: 740
    groups:
      - { label: Tooling account, x: 20, y: 30, w: 400, h: 690, tone: mgmt, icon: group-aws-account }
      - { label: Test account, x: 450, y: 30, w: 420, h: 690, tone: neutral, icon: group-aws-account }
      - { label: Production account, x: 900, y: 30, w: 380, h: 690, tone: security, icon: group-aws-account }
    nodes:
      - { id: repo, label: Git repository, sub: "prompts, IaC, config", x: 40, y: 80, w: 160, h: 86, tone: devtools, icon: res-git-repository, info: "Prompt text, agent code, guardrail settings and score thresholds are versioned here as files." }
      - { id: pipeline, label: CodePipeline, sub: release stages, x: 240, y: 80, w: 160, h: 86, tone: devtools, icon: codepipeline }
      - { id: approver, label: Approver, sub: gate 3, x: 40, y: 260, w: 160, h: 86, tone: user, icon: res-users }
      - { id: build, label: CodeBuild, sub: "gate 1, thresholds", x: 240, y: 260, w: 160, h: 86, tone: devtools, icon: codebuild, info: "Runs schema and assertion tests, and later compares evaluation scores with the thresholds from configuration." }
      - { id: stack, label: Candidate stack, sub: deployed by IaC, x: 480, y: 260, w: 160, h: 86, tone: devtools, icon: cloudformation, info: "A new prompt version, flow version, guardrail version or AgentCore runtime version." }
      - { id: judge, label: Judge model, sub: scores answers, x: 680, y: 260, w: 160, h: 86, tone: integration, icon: bedrock }
      - { id: dataset, label: Golden dataset, sub: S3 bucket, x: 480, y: 440, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket, info: "Common cases, edge cases, adversarial inputs and past failures, with ground truth." }
      - { id: eval, label: Evaluation job, sub: "gate 2, RAG metrics", x: 680, y: 440, w: 160, h: 86, tone: integration, icon: bedrock }
      - { id: athena, label: Athena, sub: scores for review, x: 480, y: 620, w: 160, h: 86, tone: database, icon: athena }
      - { id: results, label: Results bucket, sub: job reports, x: 680, y: 620, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: alias, label: Live alias, sub: weighted versions, x: 920, y: 80, w: 160, h: 86, tone: compute, icon: lambda, info: "A Lambda alias of the application function. Each published version pins its prompt, model and guardrail versions." }
      - { id: canary, label: Synthetic canary, sub: scheduled requests, x: 1100, y: 80, w: 160, h: 86, tone: mgmt, icon: cloudwatch }
      - { id: alarm, label: CloudWatch alarm, sub: "quality, latency, cost", x: 920, y: 260, w: 160, h: 86, tone: mgmt, icon: res-cloudwatch-alarm }
      - { id: users, label: Users, sub: small share first, x: 1100, y: 260, w: 160, h: 86, tone: user, icon: res-users }
      - { id: feedback, label: Feedback store, sub: linked to traces, x: 920, y: 620, w: 160, h: 86, tone: database, icon: res-database }
    edges:
      - { from: repo, to: pipeline, step: 1 }
      - { from: pipeline, to: stack, step: 2 }
      - { from: pipeline, to: build, step: 3 }
      - { from: build, to: stack, step: 3 }
      - { from: dataset, to: eval, step: 4 }
      - { from: eval, to: judge, step: 5 }
      - { from: eval, to: results, step: 6 }
      - { from: results, to: athena, step: 7 }
      - { from: approver, to: pipeline, step: 8 }
      - { from: pipeline, to: alias, step: 9 }
      - { from: users, to: alias, step: 10 }
      - { from: canary, to: alias, step: 11 }
      - { from: alias, to: alarm, step: 12, dashed: true }
      - { from: users, to: feedback, step: 13 }
      - { from: feedback, to: dataset, step: 14, dashed: true }
    steps:
      - "A commit that changes a prompt, flow, agent or guardrail setting starts the pipeline."
      - "CodePipeline assumes a role in the test account and deploys the candidate with IaC. Cross-account artifacts use a customer managed KMS key."
      - "Gate 1: CodeBuild calls the candidate and checks completion, response structure and relevance instead of exact sentences."
      - "Gate 2: a Bedrock evaluation job runs the golden dataset against the candidate."
      - "A judge model scores each response and explains the score. RAG metrics cover retrieval and generation."
      - "The job writes its report to S3. The pipeline fails when a score is below its configured threshold."
      - "Athena queries the results, so a dashboard can show stakeholders the trend by version."
      - "Gate 3: a person reviews the results and approves. No answer in seven days counts as a failure."
      - "The pipeline assumes a role in production and shifts a small weight of the live alias to the new version."
      - "Users call the alias, and only the small share reaches the new version."
      - "A canary sends synthetic requests, so problems show up even without user traffic."
      - "If quality, latency, errors or cost breach an alarm, the alias goes back to the last version."
      - "User feedback is stored with the trace, prompt version and model version of the answer."
      - "A reviewer turns failing cases into new golden dataset entries, so the next run tests them."
cards:
  - id: reference-architectures-430
    q: "A team edits prompts often and wants no quality regression to reach production. Which gates belong in the pipeline?"
    a: "Automated tests, then an **evaluation on a versioned dataset** with a score threshold, then **human approval**.\nEvery prompt or model configuration change starts the run."
    facts: [gates]
  - id: reference-architectures-431
    q: "Pipeline tests compare an LLM answer with an expected sentence and fail at random. What should they check?"
    a: "That the workflow completes, the structure is valid and the answer is relevant.\nModel output is not deterministic, so exact matching is unreliable."
    trap: true
    facts: [assertions]
  - id: reference-architectures-432
    q: "A release gate must score open-ended answers automatically and say why each score was given. Which Bedrock evaluation type fits?"
    a: "A **model evaluation job with a judge model**.\nA second LLM scores and explains each response, and the report lands in S3."
    facts: [judge]
  - id: reference-architectures-433
    q: "A Bedrock RAG evaluation must show whether retrieval found all the information a correct answer needs. What must the dataset include?"
    a: "**Ground truth**, used by the context coverage metric.\nContext relevance alone only judges how relevant the retrieved text is to the question."
    facts: [rag-eval]
  - id: reference-architectures-434
    q: "A team wants 5% of users on a new prompt behind a Bedrock flow, and plans to weight the flow alias. What works for a weighted split?"
    a: "Put the split in the application, such as a **Lambda weighted alias** over two function versions.\nA flow alias maps to exactly one version, so it can switch or revert but not split traffic."
    trap: true
    facts: [weighted, alias-single, flow-alias]
  - id: reference-architectures-435
    q: "A new model must be tested on real production requests while users see only the current answers. Which release strategy is it?"
    a: "**Shadow testing**.\nA canary or A/B test would show the new answers to some users."
    facts: [strategies]
  - id: reference-architectures-436
    q: "A CodePipeline manual approval gate for a prompt release is left unanswered. What happens?"
    a: "After **seven days** it counts as a failed action and the execution does not continue."
    facts: [approval]
  - id: reference-architectures-437
    q: "A generative AI API has little traffic at night, and failures there must still raise an alarm. What should call it?"
    a: "A **CloudWatch Synthetics canary**.\nIt runs on a schedule and checks availability and latency without user traffic."
    facts: [synthetics]
  - id: reference-architectures-438
    q: "After an AgentCore Runtime update, the production endpoint you created still runs the old version. Is that a failure?"
    a: "No. Only the **DEFAULT** endpoint moves to the latest version.\nOther endpoints stay on their version until you update them, which is how you promote."
    trap: true
    facts: [agent-endpoints]
  - id: reference-architectures-439
    q: "A pipeline in a tooling account deploys a generative AI stack into a test account. What must the artifact encryption and permissions use?"
    a: "A **customer managed KMS key** and roles in the test account that the pipeline assumes."
    facts: [cross-account]
---
A change to a prompt, model or agent can break quality without breaking any code. This design treats each change as a release: tests, scored evaluation, approval, a small share of traffic, then a way back.

### How it works

1. A commit starts the pipeline, which deploys the candidate to a test account.
2. Gate 1 checks structure and behavior with tests in CodeBuild.
3. Gate 2 runs a Bedrock evaluation job on a golden dataset and compares scores with thresholds.
4. Gate 3 is a human approval.
5. Production traffic moves to the new version by weight while canaries and alarms watch.
6. Failures move the alias back, and failing cases join the golden dataset.

| Question | Option | Fits when |
|---|---|---|
| Who scores | Automatic metric or assertion | The check is exact: format, required fields |
| Who scores | Judge model | Open-ended answers at pipeline scale |
| Who scores | Human reviewer | Usability, high-stake or subjective judgement |
| When | Offline, on a dataset | Before release |
| When | Online, on live traffic | Behavior a test set cannot reproduce |
| Release | Shadow | Compare with no effect on users |
| Release | A/B | Decide between versions with business metrics |
| Release | Canary | Roll out safely and revert on alarms |

| Artifact | How to version and revert |
|---|---|
| Prompt | Create a prompt version; the app references it |
| Bedrock flow | Immutable versions behind an alias |
| AgentCore agent | Runtime versions behind endpoints |
| Application | Lambda weighted alias, up to two versions |

For agents, AgentCore also offers A/B tests through AgentCore Gateway. Amazon Bedrock Agents (now Agents Classic) no longer accepts new sign-ups.

### Exam cues

- If the question says every prompt change must be checked automatically, think a pipeline with an evaluation gate and thresholds.
- If the question says explain why an answer scored low, think a judge model job.
- If the question says test on live traffic without affecting users, think shadow testing.
- If the question says revert quickly, think pointing the alias or endpoint back to the previous version.

### Remember

- Gates: tests, evaluation with a threshold, human approval.
- A manual approval fails after seven days.
- A Lambda weighted alias takes two published versions.
- AgentCore DEFAULT follows the latest version; other endpoints do not.

> **Trap:** An exact-match test is not a quality gate for model output. Check structure and behavior, and score meaning with an evaluation.

> **Trap:** Offline scores are not enough to release to everyone. Real traffic can behave unlike the golden dataset, so shift it gradually.
