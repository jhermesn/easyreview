---
title: Evaluation gates in pipelines
level: associate
order: 70
facts:
  - id: stages
    text: A generative AI pipeline can run prompt regression tests with expected outputs at build time, integration tests in staging, approval, deployment and a smoke test after deployment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/cicd-and-automation.html
  - id: any-change
    text: A change to code, a prompt or a model configuration should start a pipeline run that scores the versioned evaluation dataset and fails when quality scores fall below a set threshold.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: security-gate
    text: A pipeline should also run automated adversarial tests, for problems such as prompt injection and disclosure of personal data.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: status
    text: GetEvaluationJob returns the status of a Bedrock evaluation job, such as InProgress, Completed, Failed or Stopped.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_GetEvaluationJob.html
  - id: events
    text: The Bedrock EventBridge documentation lists job state change events for model customization jobs and batch inference jobs, and does not list evaluation jobs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-eventbridge.html
  - id: results
    text: A programmatic evaluation job writes its results as JSON Lines files under the job name and job ID in the S3 output location.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-report-s3.html
  - id: noise
    text: LLM responses vary between runs, so several runs and statistical analysis are needed to set a meaningful baseline.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-experimentation-loops.html
  - id: controlled
    text: The evaluation dataset, model, settings and prompt version are versioned inputs of an experiment, and without that tracking results are hard to compare.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-experimentation-loops.html
  - id: agentcore
    text: AgentCore dataset evaluations run an agent against a set of scenarios and score the results, which suits regression testing and CI/CD pipelines.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/dataset-evaluations.html
  - id: human-gate
    text: Final promotion to production should need formal human approval of the changes and of the automated check results.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: targets-first
    text: AWS advises setting performance targets before building an AI system, because they become the pass or fail criteria for its release.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc04-bp01.html
cards:
  - id: fm-evaluation-048
    q: A pipeline waits for an Amazon Bedrock evaluation job with an EventBridge job state rule, and the rule never fires. What should the pipeline do?
    a: "**Poll GetEvaluationJob** until the job ends, for example in a wait loop.\nThe documented Bedrock job events do not include evaluation jobs."
    trap: true
    facts: [events, status]
  - id: fm-evaluation-049
    q: An evaluation job gate reads scores as soon as the Amazon Bedrock job leaves InProgress. What must it check first?
    a: "That the status is **Completed**.\nA job can also end as Failed or Stopped, which is not a pass."
    trap: true
    facts: [status]
  - id: fm-evaluation-050
    q: A release gate fails at random although nobody changed the generative AI application. Scores differ slightly between runs. What should be done?
    a: "Run the current version **several times**, then set the tolerance from that variation."
    facts: [noise]
  - id: fm-evaluation-051
    q: Quality scores of a generative AI release cannot be compared with last month's, because the test data was edited in place. What was missing?
    a: "**Versioning** of the evaluation inputs.\nRecord dataset, model, settings and prompt version with each score."
    facts: [controlled]
  - id: fm-evaluation-052
    q: A team changes only a model's temperature setting, with no code change. Should the evaluation pipeline run?
    a: "**Yes**.\nA model configuration change can change quality, so it goes through the same scored gate."
    trap: true
    facts: [any-change]
  - id: fm-evaluation-053
    q: A prompt change passes all quality scores in the pipeline. Which other automated gate should it pass before release?
    a: "**Adversarial security tests**, such as prompt injection and personal data disclosure.\nQuality scores do not test for attacks."
    facts: [security-gate]
  - id: fm-evaluation-054
    q: A team wants regression tests for an agent in CI/CD that run a set of scenarios and score each result. Which AgentCore feature fits?
    a: "**Dataset evaluations**.\nThey run the agent against scenarios and evaluate the outcomes."
    facts: [agentcore]
  - id: fm-evaluation-055
    q: A generative AI pipeline passes every automated check for a high-risk application. Can it promote to production on its own?
    a: "It should not. Add a **human approval** step where reviewers see the changes and check results."
    trap: true
    facts: [human-gate]
  - id: fm-evaluation-084
    q: "A team compares three models on AWS first and then chooses the score that counts as good enough. What is wrong with this order?"
    a: "The threshold can be **fitted to the result**.\n- Set metrics and targets first, build a dataset that covers them, then compare the models."
    trap: true
    facts: [targets-first]
---
A gate is a pipeline step that stops a release when a measured result is not good enough. For generative AI it scores answers, because code tests can pass while answers get worse.

### How it works

Before the first run, fix the metrics and thresholds, then build a dataset that covers them.

1. A change to a prompt, model, parameter, guardrail, index or tool starts the run.
2. Fast exact tests run first, such as format and required content.
3. The candidate is deployed to a test environment.
4. The pipeline creates the evaluation job and polls until it ends.
5. It reads the scores from S3 and compares them with the gate rules.
6. It writes the report after the gate, with the scores, the input versions and the pass or fail result.

| Gate rule | Catches |
|---|---|
| Minimum score | A version that is not good enough |
| No fall beyond a tolerance against the current version | A version that is worse but still above the minimum |

Use both rules. Block on safety results, and decide in advance which other scores may block.

A Step Functions workflow or a pipeline service can run the wait and compare steps. After release, keep a canary release with alarms and rollback, because a test set does not contain every case.

### Exam cues

- If the question says every prompt change must be checked, think an automated evaluation gate, because manual checks get skipped.
- If the question says detect when an evaluation job finishes, think polling the job status.
- If the question says flaky gate, think measured tolerance, because the same version can score differently.

### Remember

- Fast tests often, the judged set before release.
- Threshold plus no regression.
- Version dataset, model, settings and prompt.

> **Trap:** A failed evaluation job is not a low score and not a pass. Check the job status before reading results.
