---
title: Elastic Beanstalk operations and troubleshooting
level: associate
order: 90
facts:
  - id: instance-profile-create
    text: "Elastic Beanstalk no longer creates its default EC2 instance profile; users must create or select a profile with suitable permissions."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-instanceprofile.html
cards:
  - id: elastic-beanstalk-066
    q: "An Elastic Beanstalk environment needs an EC2 instance profile but none exists. What should the operator do?"
    a: "Create an EC2 instance profile containing an IAM role with the required permissions, then select it for the environment. Elastic Beanstalk no longer creates the default profile automatically."
    facts: [instance-profile-create]
---
Elastic Beanstalk environment setup requires an EC2 instance profile with suitable permissions. Operators must create or select the profile.

### How it works

1. Check whether a suitable EC2 instance profile exists for the environment.
2. Create or select a profile with the required permissions.

### Exam cues

- If the question says an Elastic Beanstalk environment has no instance profile, think create or select one, because Beanstalk no longer creates its default profile automatically.

### Remember

- The EC2 instance profile needs suitable permissions.
- Elastic Beanstalk no longer creates the default profile.

> **Trap:** Do not wait for Elastic Beanstalk to create its default EC2 instance profile automatically.
