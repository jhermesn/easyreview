---
title: Generative AI assistants
level: foundational
order: 10
facts:
  - id: developer
    text: Amazon Q Developer is a generative AI conversational assistant that helps understand, build, extend and operate AWS applications, answering questions about architecture, resources, best practices and documentation.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#what-is
  - id: assistant
    text: "The Amazon Q Developer chat in the AWS Management Console and Console Mobile Application is now called the AWS assistant."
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
  - id: signups-closed
    text: "Since May 15, 2026, new Amazon Q Developer Free tier accounts and new Q Developer subscriptions are blocked; existing Pro subscriptions can still add users."
    source: https://aws.amazon.com/blogs/devops/amazon-q-developer-end-of-support-announcement/
  - id: paid-end
    text: "Amazon Q Developer IDE plugins and paid subscriptions reach end of support on April 30, 2027, and AWS points to Kiro."
    source: https://aws.amazon.com/blogs/devops/amazon-q-developer-end-of-support-announcement/
  - id: cli
    text: "The Amazon Q Developer command line tool has become the Kiro CLI."
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/command-line.html
cards:
  - id: amazon-q-001
    q: A developer wants an AI assistant that answers questions about AWS architecture and their own AWS resources. Which AWS service fits?
    a: "Amazon Q Developer; in the console its chat is now called the AWS assistant, which the end of the IDE plugins and paid subscriptions does not affect."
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
  - date: 2026-12-22
    note: "Amazon Q Developer takes no new sign-ups since May 15, 2026, its paid subscriptions also end on April 30, 2027, and the Q CLI is now the Kiro CLI."
    cards: [amazon-q-001]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: []
---
Amazon Q Developer is a generative AI assistant for understanding, building and operating AWS applications. Its console chat is now called the AWS assistant, and its command line tool has become the Kiro CLI. New sign-ups closed on May 15, 2026, and the IDE plugins and paid subscriptions end on April 30, 2027, with Kiro as the successor.

### How it works

| Service | Helps with | Notes |
|---|---|---|
| Amazon Q Developer | Understanding, building and operating AWS applications | No new sign-ups; IDE plugins and paid subscriptions end April 30, 2027 |
| AWS Quick | Workplace intelligence, dashboards, research and automations | Organizations use IAM Identity Center or IAM federation and per-user subscriptions; individuals can sign up without an AWS account |

1. Ask Amazon Q Developer about AWS architecture, resources, best practices or documentation.
2. In an IDE, use Amazon Q Developer to chat about code, complete or generate code, scan for security vulnerabilities, or help upgrade, debug and optimize it.
3. Use AWS Quick for workplace tasks such as grounding answers in company documents, research, dashboards and automations.

### Exam cues

- If the question says questions about AWS resources in the console, think the AWS assistant (formerly Amazon Q Developer chat).
- If the question says a new team wants an AI coding assistant, think Kiro, because Amazon Q Developer takes no new sign-ups.
- If the question says an IDE assistant should help with code or scan it for security vulnerabilities, think Amazon Q Developer.
- If the question says employees need company knowledge, research, dashboards and automations, think AWS Quick.

### Remember

- Q Developer: no new sign-ups since May 15, 2026; IDE plugins and paid subscriptions end April 30, 2027.
- The Q CLI is now the Kiro CLI.

> **Trap:** The end of support does not remove the console chat. It covers the IDE plugins and paid subscriptions.
