---
title: Agentic development with Kiro
level: foundational
order: 10
facts:
  - id: what
    text: Kiro is an agentic development environment that helps developers plan, build, test and ship software, with agentic coding, chat and Model Context Protocol (MCP) support.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html#understand
  - id: q-developer
    text: New sign-ups for the Amazon Q Developer IDE plugins ended on May 15, 2026, and the plugins reach end of support on April 30, 2027; AWS points to Kiro for similar capabilities.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html#understand
  - id: assistant
    text: Software development assistance is served by an AI assistant such as Kiro, without building your own application on Amazon Bedrock.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html#consider
  - id: chat-context
    text: You can attach documents to a Kiro chat prompt as context, and Kiro can also read files directly from your file system.
    source: https://docs.aws.amazon.com/coding-plugin-for-sap-abap/latest/devguide/using-chat.html
  - id: toolkit
    text: The Agent Toolkit for AWS gives existing coding agents, such as Kiro, skills and a connection to the AWS MCP Server; it is not an agent itself and adds no permissions beyond your IAM identity.
    source: https://docs.aws.amazon.com/agent-toolkit/latest/userguide/what-is-agent-toolkit.html
cards:
  - id: kiro-001
    q: A development team wants an AI-powered environment that plans, writes and tests code with agents and connects to tools over MCP. Which AWS offering fits?
    a: Kiro.
    facts: [what]
  - id: kiro-002
    q: How can Kiro help a team throughout software development?
    a: Kiro helps developers plan, build, test and ship software with AI agents.
    facts: [what]
  - id: kiro-003
    q: To give developers AI coding help, should a company build its own app on Amazon Bedrock?
    a: "Usually not. A ready-made assistant such as Kiro covers software development help."
    trap: true
    facts: [assistant]
  - id: kiro-023
    q: A developer wants Kiro to write code that follows a design document. How can Kiro use the document?
    a: Attach it to the chat prompt, or let Kiro read the file from your file system.
    facts: [chat-context]
  - id: kiro-017
    q: "A team keeps its own AI coding agent and wants it to use current AWS documentation and work in its AWS account. What does it add?"
    a: "The **Agent Toolkit for AWS**, with skills and the AWS MCP Server.\n- IAM still decides what the agent may do."
    facts: [toolkit]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [kiro-002]
---
Kiro brings agents into software development: they help plan features, write and change code, run tests and use tools through MCP. It's the AWS path forward for the Amazon Q Developer IDE plugins.

### How it works

1. Describe what to build in chat.
2. Kiro's agents plan the work and write or change code.
3. Agents call tools and data through MCP servers and help test and ship.

### Exam cues

- If the question says connect an existing coding agent to AWS, think Agent Toolkit for AWS.
- If the question says agentic coding environment or AI help to build software, think Kiro.

### Remember

- Q Developer IDE plugins: sign-ups ended May 15, 2026; end of support April 30, 2027.

> **Trap:** Kiro is a development tool for software teams, not a service for hosting your own models.
