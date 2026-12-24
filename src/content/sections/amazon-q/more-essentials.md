---
title: Amazon Q service basics
level: foundational
order: 20
facts:
  - id: business
    text: Amazon Q Business is a fully managed generative AI assistant that answers questions, summarizes, generates content and completes tasks based on enterprise data, with permissions-aware responses and citations.
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/what-is.html#what-is
  - id: business-closed
    text: Amazon Q Business stopped accepting new customers on July 31, 2026; AWS points to AWS Quick (earlier Amazon Quick Suite) for similar capabilities, and existing customers can keep using it.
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
  - id: signups-closed
    text: "Since May 15, 2026, new Amazon Q Developer Free tier accounts and new Q Developer subscriptions are blocked; existing Pro subscriptions can still add users."
    source: https://aws.amazon.com/blogs/devops/amazon-q-developer-end-of-support-announcement/
  - id: paid-end
    text: "Amazon Q Developer IDE plugins and paid subscriptions reach end of support on April 30, 2027, and AWS points to Kiro."
    source: https://aws.amazon.com/blogs/devops/amazon-q-developer-end-of-support-announcement/
  - id: business-rag
    text: "Amazon Q Business finds relevant enterprise documents with a retriever and uses a large language model to write the answer, which is Retrieval Augmented Generation (RAG)."
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/concepts-terms.html#retrieval-augmented-generation
  - id: q-apps
    text: Amazon Q Apps let Amazon Q Business Pro users turn a task or a conversation into a small reusable app made of cards, such as input, file upload and text output cards.
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/purpose-built-qapps.html
  - id: q-apps-source
    text: The prompt of a Q Apps card can point to the enterprise data in Amazon Q Business or to one chosen data source.
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/purpose-built-qapps-web-experience.html
  - id: q-apps-library
    text: Published Amazon Q Apps appear in a library where other users can copy and customize them, while only the creator can edit the original.
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/purpose-built-qapps-web-experience.html
cards:
  - id: amazon-q-002
    q: Employees want a generative AI assistant that answers HR and IT questions from company documents, respecting their permissions. Which AWS service was built for this?
    a: Amazon Q Business. It closed to new customers on July 31, 2026, and AWS points to AWS Quick (earlier Amazon Quick Suite).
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
    a: "A Free tier and a paid Pro subscription, but **no new sign-ups** since May 15, 2026. Paid subscriptions end April 30, 2027; AWS points to Kiro."
    facts: [qdev-tiers, signups-closed, paid-end]
  - id: amazon-q-019
    q: "How does Amazon Q Business answer a question from a company's own documents?"
    a: "With Retrieval Augmented Generation (RAG). It retrieves relevant documents first, and a large language model writes the answer from them."
    facts: [business-rag]
  - id: amazon-q-017
    q: "A user of Amazon Q Business repeats the same request every week and wants to share it with colleagues, without writing code. Which feature fits?"
    a: "**Amazon Q Apps**. The user turns the task into a small app and publishes it to the library.\n- Q Business accepts no new customers since July 31, 2026."
    facts: [q-apps, q-apps-library, business-closed]
revised:
  - date: 2026-12-22
    note: "Amazon Q Developer takes no new Free tier or Pro sign-ups since May 15, 2026, and paid subscriptions end on April 30, 2027."
    cards: [amazon-q-005]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [amazon-q-005]
---
Amazon Q Developer helps people understand, build, extend and operate AWS applications. Amazon Q Business works with enterprise data to answer questions, summarize, generate content and complete tasks. Both are built on Amazon Bedrock.

### How it works

1. Amazon Q Developer provides conversational help with AWS applications, including questions about architecture, resources, best practices and documentation.
2. Amazon Q Business uses enterprise data to answer questions, summarize, generate content and complete tasks. Its responses respect permissions and include citations.
3. Both Amazon Q assistants use Amazon Bedrock and its automated abuse detection.

### Exam cues

- If the question says an assistant for understanding or operating AWS applications, think Amazon Q Developer, because that is its purpose.
- If the question says an assistant that works from enterprise data, think Amazon Q Business, because it answers questions and completes tasks using that data.
- If the question asks what Amazon Q assistants are built on, think Amazon Bedrock, because both use it.
- If the question asks about Amazon Q Developer pricing options, think Free tier and paid Pro subscription, both closed to new sign-ups since May 15, 2026.
- If the question asks whether new customers can sign up for Amazon Q Business, think no, because it stopped accepting new customers on July 31, 2026; existing customers can continue using it.

### Remember

- Amazon Q Developer and Amazon Q Business are built on Amazon Bedrock.
- Amazon Q Apps: small shareable apps made by Q Business Pro users, listed in a library.
- Amazon Q Developer has a Free tier and a paid Pro subscription; no new sign-ups since May 15, 2026, and paid subscriptions end April 30, 2027.
- Amazon Q Business stopped accepting new customers on July 31, 2026; AWS points to AWS Quick (earlier Amazon Quick Suite) for similar capabilities.
- Amazon Q Business: retrieval plus a language model (RAG).

> **Trap:** Amazon Q Business stopped accepting new customers, but existing customers can keep using it.
