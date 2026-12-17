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
---
Amazon ECS runs and scales containers for you, on EC2 instances or on AWS Fargate.

### How it works

1. Describe the containers to run.
2. ECS places and runs them.
3. ECS keeps the desired number running and scales them.

### Exam cues

- If the question says run ECS or EKS containers without managing EC2 instances, think AWS Fargate, because it supplies serverless compute for both.
- If the question says ECS on self-managed EC2, think customer-managed instances, because the customer maintains that capacity.
- If the question says run containers with an AWS-managed orchestrator, think ECS.

### Remember

- Fully managed container orchestration.

> **Trap:** ECS is the AWS orchestrator; Kubernetes workloads use Amazon EKS.
