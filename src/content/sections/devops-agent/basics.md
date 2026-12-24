---
title: Agent Spaces and operational context
level: foundational
order: 10
facts:
  - id: purpose
    text: AWS Ops Agent, formerly AWS DevOps Agent, investigates operational failures by relating monitoring signals to code and deployments.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html#production-operations
  - id: agent-space
    text: An Ops Agent Space groups connected accounts, tool integrations and access settings for investigations.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html#how-aws-ops-agent-works
  - id: interfaces
    text: Administrators configure AWS Ops Agent in the AWS console; operators investigate incidents in its web application.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html#how-aws-ops-agent-works
  - id: telemetry-access
    text: Investigation permissions should cover the application and its dependencies, including Amazon CloudWatch and AWS CloudTrail data.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/aws-devops-agent-security-limiting-agent-access-in-an-aws-account.html#choosing-your-resource-boundaries
  - id: iam-boundary
    text: IAM policies limit which resources AWS Ops Agent can access; hiding resources from its topology does not restrict API permissions.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/aws-devops-agent-security-limiting-agent-access-in-an-aws-account.html#aws-devops-agent-security-limiting-agent-access-in-an-aws-account
  - id: space-roles
    text: Each Ops Agent Space uses its own IAM roles, which give access only to the accounts and resources configured for that space.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent-what-are-devops-agent-spaces.html
cards:
  - id: devops-agent-001
    q: An operations team needs AWS Ops Agent to investigate failures using telemetry, code and deployments. What groups its accounts and integrations?
    a: An Agent Space.
    facts: [purpose, agent-space]
  - id: devops-agent-002
    q: AWS Ops Agent can read an application but cannot investigate a failure in its supporting network. What access should the team check?
    a: Its IAM permissions for the supporting infrastructure and relevant telemetry.
    facts: [telemetry-access]
  - id: devops-agent-003
    q: Does removing a resource from the AWS Ops Agent topology revoke the agent's API access to it?
    a: No. Restrict access through IAM policies.
    trap: true
    facts: [iam-boundary]
  - id: devops-agent-014
    q: How does an AWS Ops Agent Space keep one team's investigation away from another team's accounts?
    a: Each space has its own IAM roles, which reach only the accounts and resources configured for it.
    facts: [space-roles]
---
AWS Ops Agent investigates operational incidents using signals from applications and their dependencies. Agent Spaces organize the context available to it.

### How it works

1. An administrator configures an Agent Space in the AWS console.
2. Connect accounts and monitoring tools with access to the application and its dependencies.
3. Operators use the web application to investigate failures.

### Exam cues

- If the question says correlate telemetry with recent deployments, think AWS Ops Agent, because it combines operational signals with change context.
- If the question says the agent cannot inspect a dependency, think IAM permissions, because topology visibility does not define API access.

### Remember

- Include CloudWatch and CloudTrail when scoping telemetry access.
- Each Agent Space holds its account and integration settings.

> **Trap:** A smaller topology view does not enforce a smaller permission boundary.
