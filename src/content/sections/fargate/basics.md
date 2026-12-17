---
title: "Fargate basics"
level: foundational
order: 5
facts:
  - id: serverless-containers
    text: "AWS Fargate runs containers without provisioning, configuring or scaling clusters of EC2 instances; you set CPU and memory per task."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html#AWS_Fargate
  - id: eks-containers
    text: "AWS Fargate also runs Amazon EKS Kubernetes pods without requiring customers to administer the virtual machines hosting those containers."
    source: https://docs.aws.amazon.com/eks/latest/userguide/fargate.html
cards:
  - id: fargate-017
    q: "A team wants to run containers on ECS without managing any EC2 instances. What should it use?"
    a: "AWS Fargate."
    facts: [serverless-containers]
  - id: fargate-003
    q: "What resources does a team choose for an AWS Fargate task?"
    a: "Set CPU and memory per task."
    facts: [serverless-containers]
  - id: fargate-020
    q: "Can AWS Fargate run containers managed by Amazon EKS as well as Amazon ECS?"
    a: "Yes. Fargate provides compute for ECS containers and EKS pods without customer administration of their hosts."
    facts: [eks-containers, serverless-containers]
revised:
  - date: 2026-11-23
    note: The card now asks which resources are set per task.
    cards: [fargate-003]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: []
---
AWS Fargate is serverless compute for containers: you run tasks without managing servers.

### How it works

1. Package the app in a container.
2. Set the CPU and memory for the task.
3. Fargate runs it with no servers for you to manage.

### Exam cues

- If the question says run ECS containers or EKS pods without managing hosts, think AWS Fargate, because it supplies the container compute.
- If the question says containers without managing servers, think Fargate.

### Remember

- You choose CPU and memory per task.

> **Trap:** Fargate is not a separate orchestrator; it is the serverless way to run ECS (or EKS) workloads.
