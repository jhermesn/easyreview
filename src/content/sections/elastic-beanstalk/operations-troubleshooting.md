---
title: Elastic Beanstalk operations and troubleshooting
level: associate
order: 90
facts:
  - id: instance-profile-create
    text: "Elastic Beanstalk no longer creates the default aws-elasticbeanstalk-ec2-role instance profile. For a Standard environment, create or select an EC2 instance profile with suitable role permissions; Cluster environments do not use instance profiles."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-instanceprofile.html
  - id: instance-profile-role
    text: An EC2 instance profile supplies an IAM role to EC2 instances in an Elastic Beanstalk Standard environment.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-instanceprofile.html
  - id: all-at-once-fastest
    text: "All at once is the fastest Elastic Beanstalk deployment policy, at the cost of a short outage while every instance takes the new version."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.deploy-existing-version.html
cards:
  - id: elastic-beanstalk-067
    q: How do EC2 instances in an Elastic Beanstalk Standard environment receive an IAM role for AWS access?
    a: The environment uses an EC2 instance profile containing the role.
    facts: [instance-profile-role]
  - id: elastic-beanstalk-066
    q: "An Elastic Beanstalk Standard environment needs an EC2 instance profile but none exists. What should the operator do?"
    a: "Create or select an EC2 instance profile with suitable role permissions. Elastic Beanstalk no longer creates the default profile automatically; Cluster environments do not use instance profiles."
    facts: [instance-profile-create]
  - id: elastic-beanstalk-068
    q: "An Elastic Beanstalk environment must take new application versions in the least time, and a brief outage is acceptable. Which deployment policy fits?"
    a: "All at once. It is the fastest policy, but every instance is briefly out of service during the deployment."
    facts: [all-at-once-fastest]
---
Elastic Beanstalk Standard environments use an EC2 instance profile to pass a role to their EC2 instances. Create or select a suitable profile. Cluster environments do not use an instance profile. For deployments, All at once is the quickest policy.

### How it works

1. For a Standard environment, check whether a suitable EC2 instance profile exists.
2. Create or select a profile with suitable role permissions. Cluster environments do not use instance profiles.
3. When deployment speed matters more than availability, use the All at once deployment policy.

### Exam cues

- If the question says Elastic Beanstalk instances need an IAM role, think an EC2 instance profile, because it passes the role to the instances.
- If the question says a Standard environment has no instance profile, think create or select one with suitable role permissions, because Elastic Beanstalk no longer creates its default profile automatically.
- If the question says an Elastic Beanstalk Cluster environment, remember it does not use an instance profile.
- If the question says the quickest Elastic Beanstalk deployment and a short outage is acceptable, think All at once, because it updates every instance at the same time.

### Remember

- Standard environments use an EC2 instance profile with suitable role permissions.
- Cluster environments do not use an instance profile.
- Elastic Beanstalk no longer creates the default profile.

> **Trap:** Cluster environments do not use instance profiles, and Elastic Beanstalk no longer creates the default profile automatically.
