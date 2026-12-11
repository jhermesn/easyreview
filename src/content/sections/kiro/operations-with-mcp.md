---
title: Operational diagnosis with MCP tools
level: associate
order: 20
facts:
  - id: ide-mcp
    text: Kiro's IDE can connect to the CloudWatch Application Signals MCP server for observability tasks.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Signals-Enable-EC2Main.html#CloudWatch-Application-Signals-EC2-MCP-Prerequisites
  - id: cli-mcp
    text: Kiro CLI can connect to the AWS MCP Server and list its servers and tools with /mcp and /tools.
    source: https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html#step-3-test-connection
  - id: aws-access
    text: The AWS MCP Server uses IAM credentials to let an agent call AWS APIs and inspect account resources.
    source: https://docs.aws.amazon.com/agent-toolkit/latest/userguide/mcp-server.html
  - id: metrics
    text: The CloudWatch MCP server exposes tools that query metric values and trends through PromQL, the Prometheus query language.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-PromQL-Querying.html#CloudWatch-PromQL-Querying-MCP
  - id: runtime-context
    text: CloudWatch Application Signals exposes service events through MCP so an assistant can relate errors, incident snapshots and deployments to application code.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Signals-ServiceEvents.html#Application-Signals-ServiceEvents-MCP
  - id: event-logs
    text: Application Signals service events are stored in CloudWatch Logs for incident investigation.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Signals-ServiceEvents.html#Application-Signals-ServiceEvents-Logs
cards:
  - id: kiro-004
    q: An operator using Kiro needs live CloudWatch metric trends while diagnosing latency. Which integration supplies query tools?
    a: The CloudWatch MCP server, which exposes PromQL query tools.
    facts: [ide-mcp, metrics]
  - id: kiro-005
    q: An operator using Kiro wants to relate an application error to a recent deployment. Which MCP integration exposes that runtime context?
    a: CloudWatch Application Signals MCP, using service events and incident snapshots.
    facts: [ide-mcp, runtime-context]
  - id: kiro-006
    q: Kiro CLI cannot see the expected AWS MCP tools. Which commands show configured servers and available tools?
    a: /mcp shows servers; /tools shows tools.
    facts: [cli-mcp]
---
Kiro can use Model Context Protocol (MCP) servers to bring AWS resource data into a diagnosis. The server supplies tools; Kiro uses their results as context.

### How it works

1. Connect an MCP server in Kiro IDE or CLI. AWS API access requires suitable IAM credentials.
2. Query metric trends with CloudWatch MCP tools. Use Application Signals MCP to relate errors and deployment events to code; service events also live in CloudWatch Logs.
3. Read the tool results in chat and decide the fix; Kiro acts only through the tools and credentials it was given.

### Exam cues

- If the question says investigate runtime errors from Kiro, think Application Signals MCP, because it exposes incident snapshots and deployment context.
- If the question says an assistant needs live metric trends during a diagnosis, think the CloudWatch MCP server, because it exposes PromQL query tools.

### Remember

- `/mcp` and `/tools` help inspect a Kiro CLI connection.
- AWS MCP API access depends on IAM credentials.

> **Trap:** Connecting an assistant to MCP does not grant it unrestricted AWS access.
