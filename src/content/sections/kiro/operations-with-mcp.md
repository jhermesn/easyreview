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
  - id: permission-rules
    text: "Kiro permission rules decide known actions: allow runs the action and deny blocks it. For an action that no rule covers, Kiro asks for approval by default."
    source: https://docs.aws.amazon.com/coding-plugin-for-sap-abap/latest/devguide/kiro-permissions.html
  - id: approve-for-me
    text: With the Approve for me option Kiro judges routine actions itself, but only actions that no rule covers; deny and ask rules still take priority.
    source: https://docs.aws.amazon.com/coding-plugin-for-sap-abap/latest/devguide/kiro-permissions.html
  - id: aws-mcp-knowledge
    text: The AWS MCP Server lets an agent search current AWS documentation without authentication, while its API tools need IAM credentials.
    source: https://docs.aws.amazon.com/agent-toolkit/latest/userguide/mcp-server.html
  - id: aws-mcp-proxy
    text: With the SigV4 setup of the AWS MCP Server, you sign in with the AWS CLI and MCP Proxy for AWS signs the requests of the agent with those credentials.
    source: https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html
  - id: aurora-mcp
    text: The Aurora MySQL MCP server lets Kiro run diagnostic queries against performance_schema and information_schema, so an operator can ask in plain language which statements and tables cause load.
    source: https://aws.amazon.com/blogs/database/analyzing-aurora-mysql-issues-with-kiro-ide-and-aurora-mysql-mcp-server/
  - id: aurora-mcp-readonly
    text: Without the --allow_write_query flag the Aurora MySQL MCP server rejects statements that it parses as writes; this is a best-effort safeguard, not a security boundary. AWS suggests a clone, a restored snapshot or a reader endpoint when the target matters.
    source: https://aws.amazon.com/blogs/database/analyzing-aurora-mysql-issues-with-kiro-ide-and-aurora-mysql-mcp-server/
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
  - id: kiro-024
    q: An operator lets Kiro run read commands freely but must block destructive shell commands. How is this set up, and does Approve for me weaken it?
    a: "Write allow rules for the reads and deny rules for the destructive commands.\nApprove for me judges only actions that no rule covers, so the deny rules still apply."
    facts: [permission-rules, approve-for-me]
  - id: kiro-025
    q: An assistant such as Kiro must answer from current AWS documentation and also inspect live AWS resources. Which part of the AWS MCP Server needs IAM credentials?
    a: "Only the calls to AWS APIs.\nDocumentation search works without authentication."
    facts: [aws-mcp-knowledge]
  - id: kiro-026
    q: An engineer uses AWS CLI credentials and wants Kiro to call the AWS MCP Server with them. What signs the requests?
    a: MCP Proxy for AWS, with SigV4.
    facts: [aws-mcp-proxy]
  - id: kiro-027
    q: Kiro is connected to a production database through the Aurora MySQL MCP server without the write flag. Is that enough to guarantee read-only access?
    a: "No. The check is best effort and not a security boundary.\nFor exploration, use a clone, a restored snapshot or a reader endpoint."
    trap: true
    facts: [aurora-mcp-readonly]
---
Kiro can use Model Context Protocol (MCP) servers to bring AWS resource data into a diagnosis. The server supplies tools; Kiro uses their results as context.

### How it works

1. Connect an MCP server in Kiro IDE or CLI. AWS API access requires suitable IAM credentials.
2. Query metric trends with CloudWatch MCP tools. Use Application Signals MCP to relate errors and deployment events to code; service events also live in CloudWatch Logs.
3. Use the metric trends and service events returned by the tools to investigate the issue and decide the fix.
4. Decide what the agent may do without asking. Allow and deny rules settle known actions, and Kiro asks about the rest unless you choose Approve for me.

### Exam cues

- If the question says investigate runtime errors from Kiro, think Application Signals MCP, because it exposes incident snapshots and deployment context.
- If the question says an assistant needs live metric trends during a diagnosis, think the CloudWatch MCP server, because it exposes PromQL query tools.
- If the question says stop a coding agent from running certain commands, think a Kiro deny rule, because it blocks the action in every approval mode.
- If the question says an assistant must analyze Aurora MySQL statements in plain language, think the Aurora MySQL MCP server, because it runs the diagnostic queries for the agent.

### Remember

- `/mcp` and `/tools` help inspect a Kiro CLI connection.
- AWS MCP API access depends on IAM credentials.
- The AWS MCP Server searches documentation without credentials; API calls use IAM.

> **Trap:** Connecting an assistant to MCP does not grant it unrestricted AWS access.
