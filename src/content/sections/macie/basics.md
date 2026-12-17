---
title: "Macie basics"
level: foundational
order: 5
facts:
  - id: sensitive-data
    text: "Amazon Macie discovers sensitive data in Amazon S3 using machine learning and pattern matching, and evaluates buckets for security and access risks."
    source: https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html#what-is-macie
  - id: findings-eventbridge
    text: "Amazon Macie automatically publishes policy and sensitive data findings as events to Amazon EventBridge."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html
cards:
  - id: macie-013
    q: "A company must find personal data such as credit card numbers stored across its S3 buckets. Which service fits?"
    a: "Amazon Macie."
    facts: [sensitive-data]
  - id: macie-014
    q: "Besides discovering sensitive data in Amazon S3, what else does Amazon Macie evaluate?"
    a: "It evaluates S3 buckets for security and access risks, using machine learning and pattern matching to find sensitive data."
    facts: [sensitive-data]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [macie-014]
---
Amazon Macie finds sensitive data, such as personal information, in Amazon S3 and flags bucket security risks.

### How it works

1. Turn on Macie.
2. It builds an inventory of S3 buckets and checks their security.
3. It discovers sensitive data in objects and reports findings.

### Exam cues

- If the question says process Macie findings with another service, think EventBridge, because Macie publishes findings as events.
- If the question says find PII or sensitive data in S3, think Macie.

### Remember

- Works on Amazon S3 data.

> **Trap:** Macie looks at data in S3; it is not a threat detector for the whole account (GuardDuty).
