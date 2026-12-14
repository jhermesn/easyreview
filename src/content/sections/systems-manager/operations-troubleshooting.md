---
title: Systems Manager operations and troubleshooting
level: associate
order: 210
facts:
  - id: command-platform-documents
    text: "Systems Manager provides AWS-RunShellScript for Linux and AWS-RunPowerShellScript for Windows managed nodes."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-param-runcommand.html#param-test-console
  - id: command-history-retention
    text: "Systems Manager Run Command retains each command history for up to 30 days."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/running-commands.html
  - id: command-invocation-status
    text: "Systems Manager Run Command reports status separately for each managed-node invocation."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/monitor-commands.html#monitor-about-status
  - id: agent-preinstalled
    text: "SSM Agent comes preinstalled only on some AMIs from AWS and trusted third parties; an instance from another image needs the agent installed before it can become a managed node."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/ami-preinstalled-agent.html
  - id: parameter-update-event
    text: "Parameter Store sends an event to EventBridge when a parameter value is updated, on a best-effort basis."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-eventbridge-events.html
cards:
  - id: systems-manager-144
    q: "Which Systems Manager Run Command documents run shell commands on Linux and PowerShell commands on Windows?"
    a: "Use AWS-RunShellScript for Linux and AWS-RunPowerShellScript for Windows."
    facts: [command-platform-documents]
  - id: systems-manager-145
    q: "Where can an operator review Systems Manager Run Command execution results for individual managed nodes?"
    a: "Inspect each invocation status and command history. Command history is available for up to 30 days."
    facts: [command-history-retention, command-invocation-status]
  - id: systems-manager-149
    q: "An EC2 instance launched from a custom AMI never appears as a Systems Manager managed node, although its instance profile is correct. What should the operator check?"
    a: "Whether SSM Agent is installed. It is preinstalled only on some AWS and trusted third-party AMIs."
    facts: [agent-preinstalled]
  - id: systems-manager-150
    q: "A team must start an automation whenever a Systems Manager Parameter Store value is updated. Which service delivers the change notification?"
    a: "Amazon EventBridge. Parameter Store sends an event when a parameter value is updated, on a best-effort basis."
    facts: [parameter-update-event]
---
Systems Manager Run Command provides documents for Linux and Windows commands and reports the execution status for each managed node.

### How it works

1. Choose AWS-RunShellScript for Linux managed nodes or AWS-RunPowerShellScript for Windows managed nodes.
2. Inspect each managed-node invocation's status when reviewing execution results.
3. Use command history within its retention period of up to 30 days.

### Exam cues

- If the question says execute PowerShell on Windows managed nodes, think AWS-RunPowerShellScript, because it is the Windows Run Command document.
- If the question says verify execution on each node, think invocation status, because Run Command reports each managed-node invocation separately.
- If the question says an instance from a custom AMI never becomes a managed node, think a missing SSM Agent, because only some AMIs ship with it.
- If the question says react to a Parameter Store value change, think an EventBridge rule, because Parameter Store emits update events.

### Remember

- Linux: AWS-RunShellScript. Windows: AWS-RunPowerShellScript.
- Command history is retained for up to 30 days.

> **Trap:** Command history is not retained indefinitely; it is available for up to 30 days.
