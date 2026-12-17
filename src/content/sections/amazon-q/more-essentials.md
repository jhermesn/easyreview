---
title: "PLACEHOLDER amazon-q/more-essentials"
level: foundational
order: 20
facts:
  - id: business
    text: Amazon Q Business is a fully managed generative AI assistant that answers questions, summarizes, generates content and completes tasks based on enterprise data, with permissions-aware responses and citations.
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/what-is.html#what-is
  - id: business-closed
    text: Amazon Q Business stopped accepting new customers on July 31, 2026; AWS points to Amazon Quick Suite for similar capabilities, and existing customers can keep using it.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html#understand
  - id: bedrock
    text: Amazon Q Developer and Amazon Q Business are built on Amazon Bedrock and use its automated abuse detection.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#what-is
  - id: developer
    text: Amazon Q Developer is a generative AI conversational assistant that helps understand, build, extend and operate AWS applications, answering questions about architecture, resources, best practices and documentation.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#what-is
  - id: qdev-tiers
    text: "Amazon Q Developer has a Free tier and a paid Amazon Q Developer Pro subscription."
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html#pricing
cards:
  - id: amazon-q-002
    q: Employees want a generative AI assistant that answers HR and IT questions from company documents, respecting their permissions. Which AWS service was built for this?
    a: Amazon Q Business. It closed to new customers on July 31, 2026, and AWS points to Amazon Quick Suite.
    facts: [business, business-closed]
  - id: amazon-q-003
    q: Which AWS service are the Amazon Q assistants built on?
    a: Amazon Bedrock.
    facts: [bedrock]
  - id: amazon-q-004
    q: Is Amazon Q a service for training custom machine learning models?
    a: No. Amazon Q is a set of ready-to-use generative AI assistants; custom model training is Amazon SageMaker AI.
    trap: true
    facts: [developer, business]
  - id: amazon-q-005
    q: "What pricing options are available for Amazon Q Developer?"
    a: "Amazon Q Developer has a Free tier and a paid Amazon Q Developer Pro subscription."
    facts: [qdev-tiers]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [amazon-q-005]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
