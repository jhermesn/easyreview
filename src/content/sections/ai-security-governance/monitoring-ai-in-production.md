---
title: Monitoring AI in production
level: foundational
order: 70
facts:
  - id: data-drift
    text: Data drift occurs when production inputs change from the data used for training or the last evaluation.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-drift.html#prod-monitoring-drift-types
  - id: concept-drift
    text: Concept drift changes the relationship between inputs and the desired answers even when incoming questions appear similar.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-drift.html#prod-monitoring-drift-types
  - id: quality-drift
    text: Model quality monitoring tracks changes in prediction performance, including accuracy.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html
  - id: quality-signals
    text: Production AI quality monitoring should track relevance, false or misleading answers and unfair outputs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-performance.html
  - id: group-results
    text: Fairness oversight should monitor performance across groups and apply additional checks for consequential applications.
    source: https://aws.amazon.com/blogs/security/enabling-ai-adoption-at-scale-through-enterprise-risk-management-framework-part-2/
  - id: bias-drift
    text: Production monitoring distinguishes changes in prediction bias from changes in overall model quality.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html
  - id: alerts-response
    text: Monitoring alerts should reach the relevant stakeholders with an action and a documented investigation and response procedure.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-performance.html
  - id: diagnose-remediate
    text: Responses to detected quality problems can include model retraining, investigation of upstream systems or correction of data quality issues.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html
  - id: knowledge-maintenance
    text: Production maintenance includes refreshing the knowledge sources used to ground generated answers.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-maintenance.html#prod-monitoring-maintenance-scaling
  - id: rollback
    text: A limited production rollout should return to the previous stable version when a critical monitored measure deteriorates.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html#prod-monitoring-advanced-operations-deployment
  - id: reviewer-disagreement
    text: Tracking how often reviewers agree with a model, and where they disagree, can reveal systematic problems with the model.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp01.html
  - id: incident-plan
    text: Production AI needs incident procedures written for model failures, security breaches and harmful outputs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-security.html
  - id: rehearse
    text: A game day simulates an event to test how systems, processes and teams respond.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html
  - id: model-monitor
    text: "Amazon SageMaker Model Monitor compares a model in production with a baseline made from its training data and watches data quality, model quality and bias drift."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html
  - id: model-monitor-closed
    text: "Since July 30, 2026, new customers can no longer start using Amazon SageMaker Model Monitor; existing customers can continue to use it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html
cards:
  - id: ai-security-governance-040
    q: An AI assistant receives questions about a newly introduced product that was absent from its last evaluation. What should the team investigate first?
    a: Data drift, a change in incoming inputs. Compare the new questions with the evaluation baseline before choosing a response.
    facts: [data-drift]
  - id: ai-security-governance-041
    q: An AI system receives familiar questions, but a changed business context makes its old answers unsuitable. Which drift best explains this?
    a: Concept drift. The relationship between inputs and acceptable answers has changed even though the questions look similar.
    facts: [concept-drift]
  - id: ai-security-governance-042
    q: An AI application's overall score stays steady while outcomes worsen for one customer group after launch. What should operations investigate?
    a: Bias drift and performance by group. A stable aggregate score can conceal changes in unfair outcomes.
    trap: true
    facts: [group-results, bias-drift, quality-drift]
  - id: ai-security-governance-043
    q: An AI quality alert fires after a data feed starts delivering poor inputs. Should the team immediately retrain the model?
    a: Investigate the upstream feed and correct the data problem first. Retraining is one response, but the remedy should follow the diagnosed cause.
    trap: true
    facts: [diagnose-remediate]
  - id: ai-security-governance-044
    q: During a limited AI rollout, a new version breaches a critical quality threshold. Which immediate containment action fits?
    a: Roll back to the previous stable version. This limits exposure while the team investigates the regression.
    facts: [rollback]
  - id: ai-security-governance-045
    q: An AI operations dashboard shows quality alerts, but nobody has a defined response responsibility. What should the operating process add?
    a: Route each alert to a responsible stakeholder with an action and a response procedure. Detection needs an operational response.
    facts: [alerts-response]
  - id: ai-security-governance-046
    q: An AI assistant grounded in company documents begins using outdated information. Which maintenance action fits the identified source problem?
    a: Refresh its grounding knowledge sources. Production maintenance must keep the information supplied to generated answers current.
    facts: [knowledge-maintenance]
  - id: ai-security-governance-072
    q: The share of AI cases escalated to people keeps rising. How should the owner read this signal?
    a: As a reason to investigate. The model may be facing unfamiliar inputs, an upstream feed may have broken, or the escalation threshold may be set badly.
    facts: [reviewer-disagreement, data-drift, diagnose-remediate]
  - id: ai-security-governance-073
    q: An AI incident plan exists on paper. How can the business show that escalation and containment work within the required time?
    a: Rehearse it with a simulated incident, often called a game day. Measure the response and fix the gaps it exposes.
    facts: [rehearse, incident-plan]
  - id: ai-security-governance-179
    q: "Which Amazon SageMaker feature compares a deployed model with a baseline from its training data?"
    a: "Amazon SageMaker Model Monitor. It watches data quality, model quality and bias.\nIt is closed to new customers, while existing customers can keep using it."
    facts: [model-monitor, model-monitor-closed]
diagrams:
  - id: production-monitoring-cycle
    title: From quality signals to corrective action
    width: 600
    height: 300
    nodes:
      - { id: capture, label: Capture signals, x: 30, y: 30, w: 180, h: 56, tone: mgmt }
      - { id: alert, label: Alert owner, x: 390, y: 30, w: 180, h: 56, tone: user }
      - { id: respond, label: Investigate, x: 390, y: 210, w: 180, h: 56, tone: mgmt }
      - { id: measure, label: Correct issue, x: 30, y: 210, w: 180, h: 56, tone: neutral }
    edges:
      - { from: capture, to: alert, step: 1 }
      - { from: alert, to: respond, step: 2 }
      - { from: respond, to: measure, step: 3 }
      - { from: measure, to: capture, step: 4 }
    steps:
      - Use captured quality signals to trigger actionable alerts.
      - Route alerts to a responsible stakeholder and investigation procedure.
      - Choose a correction based on the identified cause.
      - Continue monitoring after the correction.
    facts: [quality-signals, alerts-response, diagnose-remediate]
---
AI needs monitoring after launch because inputs, expectations and output quality can change. A symptom starts an investigation; it does not establish the cause or the right remedy by itself.

### How it works

1. Track incoming data and output quality against a baseline, meaning a reference for comparison.
2. Separate changes in inputs from changes in expected answers or prediction performance.
3. Review results by group. Bias drift means a change in unfair prediction patterns over time.
4. Set actionable alert conditions and name the stakeholder responsible for responding. Attach a runbook, meaning a written investigation and response procedure.
5. Match the response to the cause. Correct poor data, refresh grounding sources or consider retraining, which teaches a model again with updated examples.
6. During a limited rollout, roll back a version that breaches a critical quality limit. Rollback means returning to the previous stable version.

| Symptom | What to investigate |
|---|---|
| New topics or input patterns | Data drift: incoming data has changed |
| Similar questions need different answers | Concept drift: the expected relationship has changed |
| Prediction accuracy falls | Model quality drift: measured performance has deteriorated |
| Outcomes worsen for a group | Bias drift: unfair prediction patterns may have changed |
| Generated answers contain invented information | Hallucination: false or misleading generated content |
| Relevance or correctness declines | Quality degradation: a symptom requiring diagnosis |

Grounding means supplying reference information for generated answers. Keep that information current; hallucinations and other quality failures need monitoring even when grounding is present.

### Exam cues

- If the question says new types of questions, think data drift, because production inputs have shifted.
- If the question says familiar inputs but changed acceptable answers, think concept drift, because expectations have changed.
- If the question says an alert with no response, think an owner and runbook, because detection alone leaves the issue unresolved.
- If the question says prove the team can respond in time, think a game day, because a written plan has not been tested.
- If the question says a critical regression during rollout, think rollback, because it contains exposure to the new version.

### Remember

- A quality drop is a symptom; diagnose its cause.
- Review group outcomes as well as aggregate measures.
- Connect alerts to responsible people and actions.
- Write AI incident procedures and rehearse them.
- Amazon SageMaker Model Monitor: drift from a baseline; closed to new customers.

> **Trap:** A drift alert does not automatically mean retraining. Poor upstream data may need correction first.

> **Trap:** A steady overall score can coexist with worsening outcomes for a group.
