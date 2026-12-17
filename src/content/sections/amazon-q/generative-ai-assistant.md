---
title: Generative AI assistants
level: foundational
order: 10
facts:
  - id: developer
    text: Amazon Q Developer is a generative AI conversational assistant that helps understand, build, extend and operate AWS applications, answering questions about architecture, resources, best practices and documentation.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#what-is
  - id: assistant
    text: The Amazon Q Developer chat in the AWS Management Console and Console Mobile Application is now called the AWS assistant; Amazon Q Developer in the IDE and on the command line keeps its name.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#what-is
  - id: ide-end
    text: AWS discontinues support for the Amazon Q Developer IDE plugins on April 30, 2027.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#what-is
  - id: qdev-ide
    text: "In an IDE such as Visual Studio Code, JetBrains or Visual Studio, Amazon Q Developer chats about code, completes code inline, generates new code, scans code for security vulnerabilities and helps upgrade, debug and optimize it."
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#what-is
  - id: aws-assistant-resources-costs
    text: "The AWS assistant, which replaced the Amazon Q Developer chat in the console, answers questions about your AWS resources and costs."
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#what-is
  - id: qdev-chat-apps
    text: "Amazon Q Developer in chat applications brings the assistant to Microsoft Teams and Slack channels, using the AmazonQDeveloperAccess managed policy and channel guardrails."
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#quick-start
  - id: quick-features
    text: "AWS Quick is an AI-powered workplace service with Quick Sight for BI dashboards, Quick Flows and Quick Automate for AI-driven automations, Quick Index to ground answers in company documents, Quick Research for cited research reports, and apps built from natural language."
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html#what-is
  - id: quick-access
    text: "Organizations provision AWS Quick in the AWS Management Console with IAM Identity Center or IAM federation and per-user subscriptions; individuals can sign up without an AWS account."
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html#accessing-quick
cards:
  - id: amazon-q-001
    q: A developer wants an AI assistant that answers questions about AWS architecture and their own AWS resources. Which AWS service fits?
    a: Amazon Q Developer; in the console its chat is now called the AWS assistant.
    facts: [developer, assistant]
  - id: amazon-q-006
    q: "Which Amazon Q Developer capabilities help a developer inside the IDE?"
    a: "Code chat, inline code completion, new code generation, security vulnerability scans, and code upgrades, debugging and optimization."
    facts: [qdev-ide]
  - id: amazon-q-007
    q: "What can Amazon Q Developer help developers do in an IDE?"
    a: "It can answer code questions, generate and complete code, and scan for security vulnerabilities."
    facts: [qdev-ide]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: []
---
Amazon Q Developer is a generative AI conversational assistant for understanding, building, extending and operating AWS applications. It answers questions about architecture, resources, best practices and documentation.

### How it works

1. Ask Amazon Q Developer about AWS architecture, resources, best practices or documentation.
2. In an IDE, use it to chat about code, complete code inline, generate code, scan for security vulnerabilities, or upgrade, debug and optimize code.
3. Use its chat in the AWS Management Console and Console Mobile Application under the name AWS assistant; in IDEs and on the command line, it keeps the Amazon Q Developer name.

### Exam cues

- If the question says generative AI assistant for understanding or operating AWS applications, think Amazon Q Developer, because it answers questions about AWS architecture and resources.
- If the question says code chat, inline completion, code generation or code security scans in an IDE, think Amazon Q Developer, because those are IDE capabilities.
- If the question says Amazon Q Developer chat in the AWS console, think AWS assistant, because that is its current console name.

### Remember

- Amazon Q Developer IDE plugin support ends April 30, 2027.

> **Trap:** The console chat is called AWS assistant, but Amazon Q Developer keeps its name in IDEs and on the command line.
