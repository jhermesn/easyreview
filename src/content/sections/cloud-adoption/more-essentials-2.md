---
title: Migration and modernization tools
level: foundational
order: 60
facts:
  - id: migration-factory
    text: Cloud Migration Factory on AWS coordinates and automates tasks in large-scale migrations.
    source: https://docs.aws.amazon.com/solutions/cloud-migration-factory-on-aws/
  - id: transform
    text: AWS Transform provides tools for modernization and migration across workloads.
    source: https://docs.aws.amazon.com/transform/latest/userguide/what-is-service.html
  - id: app2container
    text: AWS App2Container helps move existing applications into containers managed by services including Amazon ECS and Amazon EKS.
    source: https://docs.aws.amazon.com/app2container/latest/UserGuide/what-is-a2c.html
  - id: app2container-availability
    text: AWS App2Container closed to new customers on November 7, 2025.
    source: https://docs.aws.amazon.com/app2container/latest/UserGuide/what-is-a2c.html
cards:
  - id: cloud-adoption-036
    q: Which AWS solution coordinates and automates tasks across a large migration?
    a: Cloud Migration Factory on AWS.
    facts: [migration-factory]
  - id: cloud-adoption-037
    q: Which AWS service provides tools to modernize and migrate workloads?
    a: AWS Transform.
    facts: [transform]
  - id: cloud-adoption-038
    q: Which AWS tool helps move existing applications into containers for Amazon ECS or Amazon EKS?
    a: AWS App2Container. It closed to new customers on November 7, 2025.
    facts: [app2container, app2container-availability]
---
AWS offers tools for coordinating migrations, modernizing workloads and moving applications into containers. Each addresses a different migration need.

### How it works

| Tool | Purpose |
|---|---|
| Cloud Migration Factory on AWS | Coordinates and automates tasks in large migrations |
| AWS Transform | Provides tools for modernization and migration across workloads |
| AWS App2Container | Helps move applications into containers managed by services including Amazon ECS and Amazon EKS |

App2Container closed to new customers on November 7, 2025.

### Exam cues

- If the question says coordinate tasks across a large migration, think Cloud Migration Factory on AWS, because it automates those tasks.
- If the question says modernize and migrate workloads, think AWS Transform, because it provides tools for both.
- If the question says move existing applications into containers for Amazon ECS or Amazon EKS, think AWS App2Container, because it helps containerize applications.

### Remember

- AWS App2Container closed to new customers on November 7, 2025.

> **Trap:** AWS App2Container helps move applications into containers, but it closed to new customers on November 7, 2025.
