---
title: "Distributor packages and SSM Agent updates"
level: associate
order: 75
facts:
  - id: distributor-what
    text: "Systems Manager Distributor packages and publishes software to managed nodes; a package can be your own, an AWS agent such as the CloudWatch agent, or a third-party one."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/distributor.html
  - id: distributor-document
    text: "Distributor packages are installed with the AWS-ConfigureAWSPackage command document."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/distributor-working-with-packages-deploy.html
  - id: distributor-schedule
    text: "A State Manager association installs or updates a Distributor package on a schedule and always includes the default version of the package."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/distributor-working-with-packages-deploy.html
  - id: distributor-tags
    text: "When a State Manager association for a Distributor package targets tags, the package is installed automatically on managed nodes with matching tags."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/distributor-working-with-packages-deploy.html
  - id: agent-auto-update
    text: "With automatic SSM Agent updates turned on, Systems Manager checks every two weeks for a new version and installs it with the AWS-UpdateSSMAgent document."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-agent-automatic-updates.html
  - id: agent-association
    text: "A State Manager association can download and install new SSM Agent versions automatically on managed nodes."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/ssm-agent-automatic-updates.html
cards:
  - id: systems-manager-173
    q: "A security agent must be packaged once and installed on hundreds of managed nodes. Which AWS Systems Manager tool and document do this?"
    a: "Distributor holds the package, and the `AWS-ConfigureAWSPackage` document installs it."
    facts: [distributor-what, distributor-document]
  - id: systems-manager-162
    q: "New instances with a certain tag must always receive the default version of an AWS Systems Manager Distributor package. What should install it?"
    a: "A State Manager association that targets the tag and runs on a schedule. It applies to managed nodes with a matching tag."
    facts: [distributor-schedule, distributor-tags]
  - id: systems-manager-163
    q: "SSM Agent is outdated on many AWS Systems Manager managed nodes. How can it stay current without manual work?"
    a: "Turn on automatic SSM Agent updates, or create a State Manager association with `AWS-UpdateSSMAgent`.\nThe automatic update checks for a new version every two weeks."
    facts: [agent-auto-update, agent-association]
---
Distributor, a tool in AWS Systems Manager, packages software and publishes it to managed nodes. State Manager then keeps the software installed and current. The same pattern keeps SSM Agent itself up to date.

### How it works

1. Create a package in Distributor, or choose one from AWS or a third party. Select its default version.
2. Create a State Manager association with `AWS-ConfigureAWSPackage`. Target tags, so that new matching nodes get the package too.
3. On each scheduled run, State Manager installs or updates to the default version.
4. Turn on automatic SSM Agent updates for the nodes. Systems Manager runs `AWS-UpdateSSMAgent` when a new version exists.

### Exam cues

- If the question says install third-party software on managed nodes, think Distributor, because it packages and publishes software.
- If the question says keep the package installed on future nodes, think a State Manager association with tag targets, because it applies to matching nodes over time.
- If the question says keep SSM Agent current, think automatic agent updates, because Systems Manager then installs new versions itself.

### Remember

- Package document: `AWS-ConfigureAWSPackage`. Agent document: `AWS-UpdateSSMAgent`.
- Automatic agent update check: every two weeks.

> **Trap:** Distributor publishes the package. A schedule needs State Manager.
