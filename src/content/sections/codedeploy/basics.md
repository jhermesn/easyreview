---
title: CodeDeploy basics
level: foundational
order: 5
facts:
  - id: deployment
    text: AWS CodeDeploy automates application deployments to EC2, on-premises instances, Lambda functions and Amazon ECS services.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html
  - id: on-premises
    text: CodeDeploy can deploy application revisions to configured and registered on-premises instances.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-on-premises.html
  - id: types
    text: "In an in-place deployment CodeDeploy stops the application on each instance and installs the new revision there; in an EC2 blue/green deployment it installs the revision on replacement instances and then moves traffic to them."
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments.html
  - id: roll-back
    text: "CodeDeploy can roll back automatically to the last known good revision when a deployment fails or an alarm threshold is met; you can also redeploy an earlier revision by hand."
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
cards:
  - id: codedeploy-073
    q: A hybrid release targets Amazon EC2 instances and registered on-premises instances. What deployment work does AWS CodeDeploy automate for these targets?
    a: AWS CodeDeploy automates application deployments to EC2 and configured, registered on-premises instances.
    facts: [deployment, on-premises]
  - id: codedeploy-074
    q: Can AWS CodeDeploy deploy application revisions to registered on-premises instances?
    a: Yes. Configure, register and tag the instances before deploying.
    facts: [on-premises]
  - id: codedeploy-079
    q: "In AWS CodeDeploy, what separates an in-place deployment from a blue/green deployment on Amazon EC2?"
    a: "In-place updates the same instances and stops the application on each. Blue/green installs on new instances and then shifts traffic to them."
    facts: [types]
---
AWS CodeDeploy automates application deployments to AWS compute resources and on-premises instances.

### How it works

1. Configure the target compute resources.
2. For on-premises instances, register and tag each instance.
3. Deploy the application revision to the targets.

### Exam cues

- If the question says automate application deployments across EC2 and on-premises servers, think AWS CodeDeploy, because it supports both targets.
- If the question says keep the old servers ready while the new version starts, think blue/green, because it installs on replacement instances.
- If the question says return to the last good version when a deployment fails, think automatic rollback, because CodeDeploy redeploys the earlier revision.

### Remember

- CodeDeploy supports EC2, on-premises instances, Lambda functions and Amazon ECS services.
- Deployment types: in-place and blue/green.

> **Trap:** CodeDeploy can deploy to registered on-premises instances as well as AWS compute resources.
