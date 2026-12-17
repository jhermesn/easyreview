---
title: "ECS basics"
level: foundational
order: 5
facts:
  - id: orchestration
    text: "Amazon ECS is a fully managed container orchestration service for deploying, managing and scaling containerized applications."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html#Welcome
  - id: self-managed-ec2
    text: "With self-managed EC2 capacity for Amazon ECS, the customer selects, configures and maintains the underlying instances."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-configuration.html#ecs-configuration-capacity
  - id: fargate-compute
    text: "AWS Fargate runs ECS tasks without customers managing EC2 instances."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html
  - id: fargate-ecs-eks
    text: "AWS Fargate provides serverless compute for containers with Amazon ECS and Amazon EKS."
    source: https://aws.amazon.com/fargate/
  - id: eks-kubernetes
    text: "Amazon EKS runs Kubernetes workloads."
    source: https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html
  - id: cluster-grouping
    text: "An Amazon ECS cluster logically groups tasks and services; the containers run on the capacity associated with that cluster."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-configuration.html
  - id: compute-options
    text: "Amazon ECS supports AWS Fargate, self-managed EC2 instances, and ECS Managed Instances; AWS provisions, patches, and scales the EC2 hosts for Managed Instances."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-configuration.html#ecs-configuration-capacity
cards:
  - id: ecs-076
    q: "A team packages its app as Docker containers and wants AWS to run and scale them with an AWS-native orchestrator. Which service fits?"
    a: "Amazon Elastic Container Service (Amazon ECS)."
    facts: [orchestration]
  - id: ecs-080
    q: "Who maintains the underlying instances for Amazon ECS on self-managed EC2 capacity?"
    a: "The customer selects, configures and maintains the EC2 instances."
    facts: [self-managed-ec2]
  - id: ecs-095
    q: "Which AWS compute option runs containers with either Amazon ECS or Amazon EKS without managing EC2 instances?"
    a: "AWS Fargate. Amazon EKS runs Kubernetes workloads."
    facts: [fargate-ecs-eks, fargate-compute, eks-kubernetes]
revised:
  - date: 2026-12-17
    note: "Added cluster boundaries and the ECS Managed Instances compute option."
    cards: []
---
Amazon ECS runs and scales containers for you. A cluster groups tasks and services; its associated compute capacity runs the containers.

### How it works

1. Choose AWS Fargate, self-managed EC2, or ECS Managed Instances. Fargate removes EC2 host management; with Managed Instances, AWS provisions, patches, and scales the EC2 hosts.
2. Describe the containers to run.
3. ECS places and runs them on the cluster's capacity.
4. ECS keeps the desired number running and scales them.

### Exam cues

- If the question says run ECS or EKS containers without managing EC2 instances, think AWS Fargate, because it supplies serverless compute for both.
- If the question says ECS on self-managed EC2, think customer-managed instances, because the customer maintains that capacity.
- If the question says run containers with an AWS-managed orchestrator, think ECS.

### Remember

- Fully managed container orchestration.
- A cluster is a logical group; its associated capacity runs the containers.
- Compute choices include Fargate, self-managed EC2, and ECS Managed Instances.

> **Trap:** ECS is the AWS orchestrator; Kubernetes workloads use Amazon EKS.
