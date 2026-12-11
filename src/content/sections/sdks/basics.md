---
title: "SDKs basics"
level: foundational
order: 5
facts:
  - id: sdk-libraries
    text: "AWS SDKs provide libraries and APIs that let application code use AWS services from a programming language."
    source: https://aws.amazon.com/what-is/sdk/#amsc3--1chu1sx
  - id: direct-api
    text: "Direct HTTPS requests to AWS APIs can be signed with temporary credentials and their session token."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html
cards:
  - id: sdks-010
    q: "An application written in Java must store files in Amazon S3. What should it use to call S3?"
    a: "The AWS SDK for Java, a library that calls AWS APIs from code."
    facts: [sdk-libraries]
  - id: sdks-011
    q: "How can an application authenticate a direct HTTPS request to an AWS API using temporary credentials?"
    a: "Sign the request with the temporary credentials and include their session token."
    facts: [direct-api]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [sdks-011]
---
AWS SDKs let programs call AWS services from languages such as Python, Java and JavaScript.

### How it works

1. Add the SDK for your language to the application.
2. Configure credentials.
3. Call AWS services from the code.

### Exam cues

- If the question says sign a direct HTTPS request with temporary AWS credentials, think request signing and the session token, because an SDK is not required.
- If the question says call AWS services from application code, think an AWS SDK.

### Remember

- Libraries per programming language.

> **Trap:** The SDK is for code; the AWS CLI is for commands and scripts in a shell.
