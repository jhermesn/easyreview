---
title: FIS scenarios and faults for containers and Lambda
level: professional
order: 50
facts:
  - id: scenarios
    text: The FIS scenario library is console only; a scenario is saved as an experiment template after its parameters are filled in, and it cannot be imported directly.
    source: https://docs.aws.amazon.com/fis/latest/userguide/scenario-library.html
  - id: az-power
    text: "AZ Availability Power Interruption removes zonal compute and blocks new capacity, cuts subnet connectivity for 2 minutes, fails over RDS clusters whose writer is in that zone, interrupts ElastiCache nodes there and leaves one EBS volume unresponsive."
    source: https://docs.aws.amazon.com/fis/latest/userguide/az-availability-scenario.html
  - id: az-limits
    text: The AZ power interruption scenario has no stop conditions, and it does not support EKS pods or ECS tasks on Fargate.
    source: https://docs.aws.amazon.com/fis/latest/userguide/az-availability-scenario.html
  - id: cross-region
    text: The Cross-Region Connectivity scenario blocks traffic from the experiment Region to another Region at transit gateways and route tables and pauses S3 and DynamoDB global table replication.
    source: https://docs.aws.amazon.com/fis/latest/userguide/cross-region-scenario.html
  - id: eks-pod
    text: EKS pod actions such as delete, CPU or memory stress, latency and packet loss need a Kubernetes service account set up for FIS; the network actions do not work on Fargate.
    source: https://docs.aws.amazon.com/fis/latest/userguide/eks-pod-actions.html
  - id: ecs-task
    text: ECS task actions need a sidecar container running SSM Agent in the task definition; network actions also need fault injection enabled and, for some, pidMode task.
    source: https://docs.aws.amazon.com/fis/latest/userguide/ecs-task-actions.html
  - id: lambda-actions
    text: Lambda actions add invocation delay, errors or an HTTP integration response through an FIS extension layer, with configuration passed through an S3 bucket.
    source: https://docs.aws.amazon.com/fis/latest/userguide/use-lambda-actions.html
  - id: lambda-stream
    text: The FIS Lambda extension cannot be used with functions that use response streaming.
    source: https://docs.aws.amazon.com/fis/latest/userguide/use-lambda-actions.html
  - id: ssm
    text: The aws:ssm:send-command action runs AWSFIS public documents or your own SSM documents on instances and servers that run SSM Agent.
    source: https://docs.aws.amazon.com/fis/latest/userguide/actions-ssm-agent.html
  - id: api-errors
    text: FIS API throttle, internal error and unavailable actions target an IAM role and support the ec2 and kinesis API namespaces.
    source: https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html
  - id: report
    text: An FIS experiment report is a PDF of the actions, stored in S3, that can include graphs from one CloudWatch dashboard; cancelled experiments get no report.
    source: https://docs.aws.amazon.com/fis/latest/userguide/experiment-report-configuration.html
cards:
  - id: fis-029
    q: A team runs the FIS AZ power interruption scenario with its default content. Will it stop by itself when the application degrades?
    a: |-
      No. The scenario has no stop conditions.
      Add CloudWatch alarm stop conditions to the experiment template.
    trap: true
    facts: [az-limits, scenarios]
  - id: fis-030
    q: A platform team wants to create AWS FIS experiments from a scenario library entry in its pipeline. Can it import the scenario through the API?
    a: |-
      No. Scenarios are console only.
      Create the template in the console and export it, or copy the content and add the missing parameters.
    trap: true
    facts: [scenarios]
  - id: fis-031
    q: A workload must be tested as if its other Region became unreachable, without the data replicas advancing. Which FIS scenario fits?
    a: |-
      Cross-Region Connectivity.
      It blocks traffic towards that Region and pauses S3 and DynamoDB global table replication.
    facts: [cross-region]
  - id: fis-032
    q: A team must add latency to pods of an Amazon EKS service on Fargate with an AWS FIS pod action. Will it work?
    a: |-
      No. The pod network actions do not work on Fargate.
      EKS pod actions also need a service account set up for FIS.
    trap: true
    facts: [eks-pod]
  - id: fis-033
    q: An AWS FIS experiment must add network latency inside Amazon ECS tasks. What must the task definition include?
    a: |-
      A sidecar with SSM Agent, fault injection enabled, and `pidMode` set to `task`.
    facts: [ecs-task]
  - id: fis-034
    q: A team wants AWS FIS to make some invocations of a Lambda function fail without changing its code. What must it set up?
    a: |-
      The FIS Lambda extension layer on the function and an S3 configuration bucket, then a Lambda action.
      Response streaming functions cannot use it.
    facts: [lambda-actions, lambda-stream]
  - id: fis-035
    q: An application must be tested against throttling from the DynamoDB API. Can the AWS FIS API throttle action inject it?
    a: |-
      No. The API fault actions support only the `ec2` and `kinesis` namespaces.
    trap: true
    facts: [api-errors]
  - id: fis-036
    q: An EC2 application needs a custom fault that no built-in AWS FIS action offers. What can run it?
    a: |-
      `aws:ssm:send-command` with your own SSM document.
      The instances need SSM Agent and permissions.
    facts: [ssm]
  - id: fis-037
    q: Auditors want evidence of each resilience test with the application metrics before and after. What can AWS FIS produce?
    a: |-
      An experiment report, a PDF saved to S3 with graphs from a CloudWatch dashboard.
      Configure it on the experiment template.
    facts: [report]
---
AWS Fault Injection Service (FIS) ships scenarios, ready-made groups of actions, and actions that reach inside containers, functions and hosts. Pick the fault that matches the failure you want to prove you can survive.

### How it works

1. Choose a scenario or single actions.
2. Prepare the targets: tags, service account, SSM sidecar or Lambda layer.
3. Add your own stop conditions and permissions to the experiment role.
4. Run it and collect the report.

| Fault to test | Use | Preparation |
|---|---|---|
| Loss of a zone | AZ power interruption scenario | resource tags |
| Loss of a Region path | Cross-Region Connectivity scenario | resource tags |
| Pod faults | EKS pod actions | service account |
| Task faults | ECS task actions | SSM Agent sidecar |
| Function faults | Lambda actions | extension layer and S3 bucket |
| Host faults | SSM documents | SSM Agent |
| API faults | FIS API actions | target IAM role |

### Exam cues

- If the question says simulate an AZ outage across several services, think the AZ power interruption scenario.
- If the question says test a multi-Region app when the other Region is unreachable, think Cross-Region Connectivity.
- If the question says fault inside a Lambda function without code changes, think FIS Lambda actions.

### Remember

- Scenarios include no stop conditions for the AZ and Cross-Region cases: add your own.
- API fault actions: `ec2` and `kinesis` only.

> **Trap:** A scenario is a starting template. It is not ready to run until its parameters and safeguards are filled in.
