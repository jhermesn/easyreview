---
title: "Transfer Family basics"
level: foundational
order: 5
facts:
  - id: managed-sftp
    text: "AWS Transfer Family is a fully managed service for transferring files into and out of AWS storage over protocols such as SFTP."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html#what-is-aws-transfer-family
  - id: what
    text: AWS Transfer Family is a fully managed service for transferring files into and out of Amazon S3 or Amazon EFS over SFTP, FTPS, FTP, AS2 and web browser-based transfers.
    source: https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html#what-is-aws-transfer-family
cards:
  - id: transfer-family-009
    q: "A company is moving files into AWS storage and wants a managed service that supports SFTP. Which service fits?"
    a: "AWS Transfer Family transfers files into and out of AWS storage over protocols such as SFTP."
    facts: [managed-sftp]
  - id: transfer-family-004
    q: Which storage services can AWS Transfer Family write to?
    a: "Amazon S3 and Amazon EFS."
    facts: [what]
  - id: transfer-family-005
    q: "When should a company choose AWS Transfer Family for transferring files into AWS storage?"
    a: "When users or partners need a fully managed service to transfer files into Amazon S3 or Amazon EFS over standard file transfer protocols such as SFTP, FTPS or FTP."
    facts: [what, managed-sftp]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [transfer-family-005]
---
AWS Transfer Family gives partners a managed SFTP (and similar protocols) endpoint backed by AWS storage.

### How it works

1. Create a Transfer Family server.
2. Users connect with SFTP or another supported protocol.
3. Files land in AWS storage such as S3.

### Exam cues

- If the question says SFTP into S3 without servers, think Transfer Family.

### Remember

- Managed file transfer protocols.
- Protocols include SFTP, FTPS, FTP and AS2; storage can be S3 or EFS.

> **Trap:** Transfer Family serves partners using file protocols; DataSync moves bulk data between storage systems.
