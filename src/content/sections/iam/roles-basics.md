---
title: "IAM roles basics"
level: foundational
order: 5
facts:
  - id: sts-issues-credentials
    text: "AWS Security Token Service (AWS STS) issues temporary security credentials."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html
  - id: role-basic
    text: "An IAM role is an identity with permissions that an authorized caller can assume for temporary credentials. It is not tied to one person; service principals such as Amazon EC2 and AWS Lambda can assume roles for application code without long-term keys."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html#id_roles
  - id: prefer-federation
    text: "AWS recommends identity federation with temporary credentials for people, and IAM users with long-term keys only for use cases federation does not support."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html#id_roles
  - id: ec2-profile
    text: An instance profile is the container that passes an IAM role to an EC2 instance.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html#id_roles_use_switch-role-ec2_instance-profiles
  - id: ec2-credentials
    text: Applications retrieve temporary role credentials from EC2 instance metadata.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html#roles-usingrole-ec2instance-roles
  - id: third-party-role
    text: "An IAM role can give a third party access to resources in your account without sharing your security credentials. The trust policy names the AWS account of the third party."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html
cards:
  - id: iam-129
    q: "Which AWS service issues temporary security credentials?"
    a: "AWS Security Token Service (AWS STS)."
    facts: [sts-issues-credentials]
  - id: iam-110
    q: "An application on EC2 needs to read from S3. What is the recommended way to give it permissions?"
    a: "Attach an IAM role to the instance, so the app gets temporary credentials instead of stored access keys."
    facts: [role-basic]
  - id: iam-111
    q: "Employees already sign in to a corporate identity provider. How should they get access to AWS?"
    a: "Through identity federation, which gives them temporary credentials by assuming roles, instead of creating IAM users."
    facts: [prefer-federation, role-basic]
  - id: iam-201
    q: "Which IAM credential approach fits AWS Lambda workloads whose number of running executions changes with demand?"
    a: "IAM roles with temporary credentials. AWS compute services can assume roles without assigning long-term keys to each workload."
    facts: [role-basic]
  - id: iam-253
    q: "How should an outside company get access to resources in your AWS account?"
    a: "Through an IAM role that it assumes from its own account.\nYou share no passwords or access keys."
    facts: [third-party-role]
revised:
  - date: 2026-12-17
    note: "AWS compute service principals, including Lambda, can assume roles for application code."
    cards: []
  - date: 2026-11-23
    note: The EC2 role card now tests credential refresh.
    cards: []
---
An IAM role gives temporary permissions to whoever is allowed to assume it, such as an AWS service, an application or a federated user.

### How it works

1. Create a role with permission policies.
2. Say who may assume it, such as Amazon EC2, AWS Lambda, or a federated user.
3. The identity assumes the role and gets temporary credentials.

### Exam cues

- If the question says issue temporary AWS security credentials, think AWS STS, because it provides credentials with a limited lifetime.
- If the question says give an AWS service or app permissions without stored keys, think an IAM role.
- If the question says employees sign in with a corporate directory, think federation.

### Remember

- Roles use temporary credentials.
- Federation is preferred over IAM users for people.

> **Trap:** A role is not tied to one person and has no long-term password or keys.
