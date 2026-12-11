---
title: Performance recommendations
level: associate
order: 45
facts:
  - id: apply-configuration-recommendations
    text: Active RDS configuration recommendations can be applied immediately, deferred to the maintenance window, or dismissed.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/monitoring-recommendations.html
  - id: investigate-performance-recommendations
    text: For proactive or reactive RDS performance recommendations, review the proposed cause and carry out the suggested remediation.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/monitoring-recommendations.html
cards:
  - id: rds-128
    q: An Amazon RDS recommendation identifies a performance issue. Should it be treated like an immediately applicable configuration change?
    a: Review its cause and perform the remediation. Configuration recommendations separately allow immediate application or a maintenance window.
    facts: [apply-configuration-recommendations, investigate-performance-recommendations]
---
Amazon RDS recommendations require different actions depending on whether they concern configuration or performance. For a performance issue, review the proposed cause and carry out the suggested remediation. For an active configuration recommendation, choose when to apply it or dismiss it.

### How it works

1. Identify whether the recommendation concerns configuration or a proactive or reactive performance issue. This determines which action to take.
2. For a performance recommendation, read the proposed cause before acting. Follow the suggested remediation for that issue.
3. For an active configuration recommendation, choose immediate application or defer it to the maintenance window. Dismissal is also available.

### Exam cues

- If the question says an RDS recommendation identifies a performance issue, think review the cause and perform the remediation, because that is the response to proactive or reactive performance advice.
- If the question says defer an active configuration recommendation, think the maintenance window, because configuration advice supports scheduled application.
- If the question says an active configuration recommendation should not be applied, think dismissal, because RDS offers that action alongside immediate or maintenance-window application.

### Remember

- Active configuration recommendations: apply immediately, defer to maintenance, or dismiss.
- Proactive performance recommendations: review the proposed cause and remediate.
- Reactive performance recommendations: review the proposed cause and remediate.

> **Trap:** Do not treat a performance recommendation as an immediately applicable configuration change. Its proposed cause and suggested remediation need review; the configuration workflow separately offers application timing.
