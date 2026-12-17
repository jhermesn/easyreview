---
title: Database and worker operations
level: professional
order: 110
facts:
  - id: separate-update
    text: Changes submitted with the decouple operation, including a new deletion policy, are ignored; apply them in a separate earlier update.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.db.html#using-features.decoupling.db
  - id: retiring-group
    text: An external reference to a retiring environment's security group can prevent termination; preserve replacement environment access before removing the old dependency.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.terminating.html#using-features.terminating
  - id: external-access
    text: External databases can serve multiple environments and require appropriate security group and connection string configuration.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.db.html#using-features.managing.db
  - id: worker-ack
    text: Only HTTP 200 OK acknowledges successful processing and causes the daemon to delete the SQS message.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features-managing-env-tiers.html#worker-daemon
  - id: worker-error
    text: A non-200 response retries after ErrorVisibilityTimeout; no response retries after InactivityTimeout.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features-managing-env-tiers.html#worker-daemon
  - id: worker-post
    text: The worker daemon reads SQS messages and POSTs their bodies to the local application; the default path is / and port 80 is fixed.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features-managing-env-tiers.html#using-features-managing-env-tiers
cards:
  - id: elastic-beanstalk-020
    q: An Elastic Beanstalk team selects Retain and Decouple database in one update. Which policy applies?
    a: The previously active policy. The pending deletion policy is ignored. Apply Retain first, then decouple in a separate update.
    trap: true
    facts:
      - separate-update
  - id: elastic-beanstalk-052
    q: An old Elastic Beanstalk environment cannot terminate because another security group references its group. What should be checked?
    a: Preserve database access from the replacement environment, then remove the reference to the retiring environment group that blocks termination.
    facts:
      - retiring-group
      - external-access
  - id: elastic-beanstalk-053
    q: An Elastic Beanstalk worker returns 202 after accepting an SQS job. Will the daemon delete the message?
    a: No. Only 200 OK deletes it. A different response retries after ErrorVisibilityTimeout.
    trap: true
    facts:
      - worker-ack
      - worker-error
  - id: elastic-beanstalk-054
    q: An Elastic Beanstalk worker app listens on a custom port. Can the queue daemon be reconfigured to use it?
    a: No. The daemon always posts to port 80. Make the application or its proxy listen on port 80; the URL path is configurable.
    trap: true
    facts:
      - worker-post
---
Elastic Beanstalk can decouple a database for use outside its environment, and worker environments process SQS jobs through a local HTTP endpoint. Both workflows depend on applying changes in the right sequence and honoring the service's lifecycle and acknowledgment rules.

### How it works

1. Apply a database deletion policy in an update before requesting decoupling. Changes submitted with the decouple operation, including a new deletion policy, are ignored.
2. Configure an external database's security group and connection string for every environment that needs access. An external database can serve multiple environments.
3. Before retiring an environment, preserve database access from its replacement. Remove references to the retiring environment's security group, since an external reference can prevent that environment from terminating.
4. The worker daemon reads SQS messages and POSTs their bodies to the local application. The default path is `/`, and the destination port is fixed at 80.
5. Return HTTP `200 OK` only after successful processing to have the daemon delete the message. A non-200 response retries after `ErrorVisibilityTimeout`; no response retries after `InactivityTimeout`.

### Exam cues

- If the question says a deletion policy and database decoupling are requested together, think apply the policy first in a separate update, because changes submitted with decoupling are ignored.
- If the question says a replacement environment cannot access a retained database or the old environment will not terminate, think security-group references and connection-string configuration, because the external database needs access from active environments and a reference to the old environment's group can block termination.
- If the question says a worker returns a status other than 200 or listens on another port, think retry or fixed port 80, because only HTTP 200 acknowledges the message and the daemon's port cannot be changed.

### Remember

- Configure external database access with the appropriate security group and connection string.
- Worker daemon path defaults to `/`; port 80 is fixed.
- Only HTTP `200 OK` deletes a processed message.
- Non-200 response: retry after `ErrorVisibilityTimeout`. No response: retry after `InactivityTimeout`.

> **Trap:** Do not combine a new deletion policy with the decouple operation and expect it to take effect. A worker response such as HTTP 202 does not acknowledge processing.
