---
title: ECS Anywhere
level: associate
order: 90
facts:
  - id: what
    text: Amazon ECS Anywhere registers external instances, such as on-premises servers or virtual machines, to an Amazon ECS cluster.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-anywhere.html#ecs-anywhere
  - id: outbound
    text: ECS Anywhere external instances suit applications that generate outbound traffic or process data, because service load balancing isn't supported for them.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-anywhere.html#ecs-anywhere-considerations
cards:
  - id: ecs-072
    q: A company wants to run containerized batch jobs on its own on-premises servers but manage them from the same Amazon ECS control plane as its cloud tasks. Which feature fits?
    a: "**Amazon ECS Anywhere**, which registers on-premises servers as external instances in an ECS cluster."
    facts: [what]
  - id: ecs-073
    q: Can an ECS service on ECS Anywhere external instances sit behind an Application Load Balancer?
    a: "No. Service load balancing isn't supported for external instances, so they suit outbound or data processing workloads."
    trap: true
    facts: [outbound]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: []
---
ECS Anywhere registers external instances, such as on-premises servers or virtual machines, with an ECS cluster.

### How it works

1. Register an external server, such as an on-premises server or VM, with an ECS cluster.
2. Service load balancing is not supported for external instances.

### Exam cues

- If the question says run containers on on-premises servers in an ECS cluster, think ECS Anywhere, because it registers external instances with the cluster.
- If the question says on-premises tasks must receive load-balanced inbound traffic, ECS Anywhere is a poor fit.

### Remember

- External instances join an existing ECS cluster.
- No service load balancing; best for outbound or processing work.

> **Trap:** ECS Anywhere external instances are not suitable for services that require service load balancing.
