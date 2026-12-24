---
title: Insights and end of support
level: associate
order: 10
facts:
  - id: ml
    text: DevOps Guru uses machine learning on operational data, application metrics and events to find behavior that deviates from normal operating patterns.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/welcome.html
  - id: insight
    text: An insight is a collection of anomalies with recommendations; reactive insights cover behavior as it occurs and proactive insights cover behavior predicted to happen.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/concepts.html
  - id: coverage
    text: The DevOps Guru coverage boundary can be the whole account and Region, chosen CloudFormation stacks or AWS tags.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/setting-up.html
  - id: sns
    text: DevOps Guru sends notifications about insights through Amazon SNS topics.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/update-notifications.html
  - id: opsitem
    text: DevOps Guru can create an OpsItem in AWS Systems Manager OpsCenter for each new insight.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/update-settings.html
  - id: rds
    text: DevOps Guru for RDS gives detailed database analysis and recommended fixes for Aurora and RDS for PostgreSQL instances that have Performance Insights on.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-rds.html
  - id: logs
    text: With log anomaly detection turned on, insight pages show related CloudWatch log groups and clusters of anomalous log events.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/concepts.html
  - id: eos
    text: DevOps Guru stopped accepting new customers on October 29, 2026, and existing customers can use it until September 30, 2027.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/devops-guru-end-of-support.html
  - id: replacement
    text: AWS recommends Amazon CloudWatch for alerting and anomaly detection and AWS Ops Agent (formerly AWS DevOps Agent) for AI-assisted operational investigation.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/devops-guru-end-of-support.html
  - id: iac
    text: After September 30, 2027, CloudFormation templates with DevOps Guru resource types will fail to create or update.
    source: https://docs.aws.amazon.com/devops-guru/latest/userguide/devops-guru-end-of-support.html
cards:
  - id: devops-guru-001
    q: A team wants unusual application behavior found across many AWS resources without setting thresholds by hand. Which machine learning service was built for this?
    a: "Amazon DevOps Guru.\nIt learns from metrics and events what differs from normal; it is closed to new customers since October 29, 2026."
    facts: [ml, eos]
  - id: devops-guru-002
    q: What is the difference between a reactive and a proactive insight in Amazon DevOps Guru?
    a: "Reactive covers behavior happening now.\nProactive covers behavior predicted to happen."
    facts: [insight]
  - id: devops-guru-003
    q: Only the resources of one application should be analyzed by Amazon DevOps Guru. How can the team limit the scope?
    a: "Set the coverage boundary with CloudFormation stacks or AWS tags."
    facts: [coverage]
  - id: devops-guru-004
    q: An existing Amazon DevOps Guru customer wants each new insight tracked as a work item. Which integration does this?
    a: "An OpsItem in AWS Systems Manager OpsCenter."
    facts: [opsitem]
  - id: devops-guru-005
    q: For which database engines does Amazon DevOps Guru for RDS give detailed analysis and recommendations?
    a: "Amazon Aurora and Amazon RDS for PostgreSQL, with Performance Insights turned on."
    facts: [rds]
  - id: devops-guru-006
    q: A new AWS customer in 2027 needs alarms when a metric leaves its expected pattern. Should it choose Amazon DevOps Guru?
    a: "No. Use Amazon CloudWatch anomaly detection with alarms.\nDevOps Guru takes no new customers since October 29, 2026."
    trap: true
    facts: [eos, replacement]
  - id: devops-guru-007
    q: A CloudFormation template still declares Amazon DevOps Guru resources. What happens to stack operations after September 30, 2027?
    a: "Creating or updating them fails.\nRemove the resources from the template before then."
    facts: [iac]
  - id: devops-guru-008
    q: AWS is ending Amazon DevOps Guru. Which service does AWS suggest for investigating operational issues with AI help?
    a: "AWS Ops Agent (formerly AWS DevOps Agent)."
    facts: [replacement]
---
Amazon DevOps Guru watches how an application normally behaves and reports when it differs, so operators do not have to guess thresholds. AWS is ending support for it.

### How it works

1. Choose which resources it covers.
2. It analyzes metrics and events with machine learning.
3. Related anomalies are grouped into an insight with recommendations.
4. You are notified, and it can open an OpsItem.

| Service | Looks for |
|---|---|
| DevOps Guru | Unusual operational behavior across an application |
| CloudWatch anomaly detection | Values of a metric outside its expected pattern |
| GuardDuty | Security threats |
| CodeGuru | Code and runtime performance issues |

Drift of model data or predictions is a different problem, handled by model monitoring.

### Exam cues

- If the question says ML-based operational insights with recommendations, think DevOps Guru, because it groups related anomalies into an insight with advice.
- If the question says a new workload or the current recommendation, think CloudWatch and AWS Ops Agent.
- If the question says database load analysis on Aurora, think DevOps Guru for RDS.

### Remember

- No new customers since October 29, 2026.
- Support ends September 30, 2027.
- Detailed RDS analysis: Aurora and RDS for PostgreSQL.

> **Trap:** DevOps Guru finds operational problems. It does not detect threats and does not review code.
