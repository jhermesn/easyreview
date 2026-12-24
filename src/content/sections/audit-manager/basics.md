---
title: What Audit Manager does
level: foundational
order: 5
facts:
  - id: purpose
    text: "AWS Audit Manager automates the collection of evidence about your AWS usage, so you can see whether your controls work and prepare for an audit."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/what-is.html
  - id: prebuilt-frameworks
    text: "Its prebuilt frameworks group controls for standards and regulations such as PCI DSS, GDPR, HIPAA and SOC 2."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/what-is.html#features
  - id: evidence-flow
    text: "An assessment collects data from the accounts in scope, turns it into evidence and attaches it to the controls that it supports."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/what-is.html
  - id: genai-framework
    text: "The AWS generative AI best practices framework in Audit Manager collects evidence on how you use Amazon Bedrock and Amazon SageMaker AI."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/aws-generative-ai-best-practices.html
  - id: genai-principles
    text: "That framework covers eight principles: responsible, safe, fair, sustainable, resilience, privacy, accuracy and secure."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/aws-generative-ai-best-practices.html#what-are-aws-generative-ai-best-practices
  - id: closed-new
    text: "Audit Manager is closed to new customers since April 30, 2026. Existing customers can keep using it."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/what-is.html
  - id: artifact-reports
    text: "AWS Artifact gives access to the compliance reports of AWS itself, such as SOC and PCI reports."
    source: https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html
cards:
  - id: audit-manager-015
    q: "A company must collect evidence for an audit of its AWS accounts again and again. Which AWS service automates this?"
    a: "AWS Audit Manager.\nIt collects evidence and links it to controls. It is closed to new customers, so only existing customers can use it."
    facts: [purpose, evidence-flow, closed-new]
  - id: audit-manager-016
    q: "Which AWS service has a ready framework to collect evidence that generative AI on Amazon Bedrock follows best practices?"
    a: "AWS Audit Manager, with its generative AI best practices framework.\nThe controls cover principles such as fairness, privacy and safety."
    facts: [genai-framework, genai-principles]
  - id: audit-manager-017
    q: "What is a framework in AWS Audit Manager?"
    a: "A set of controls for a standard, a regulation or a group of best practices.\nPrebuilt ones exist for standards such as PCI DSS, HIPAA and SOC 2."
    facts: [prebuilt-frameworks]
  - id: audit-manager-018
    q: "Does AWS Audit Manager make a workload compliant?"
    a: "No. It collects evidence that helps you show whether your controls work.\nYou still set up the controls and fix the problems."
    trap: true
    facts: [purpose, evidence-flow]
---

AWS Audit Manager gathers the proof that an auditor asks for. Instead of taking screenshots by hand, you choose a framework, and the service collects evidence from your accounts.

### How it works

1. Choose a framework, which is a set of controls.
2. Create an assessment and choose the accounts in scope.
3. Audit Manager collects data, turns it into evidence and attaches it to the controls.

### Exam cues

- If the question says automate evidence collection for an audit, think Audit Manager, because it links evidence to controls.
- If the question says evidence that a generative AI application follows best practices, think the generative AI framework of Audit Manager, because it covers Amazon Bedrock and Amazon SageMaker AI.

### Remember

- Audit Manager is closed to new customers.
- The generative AI framework has eight principles, including fair, safe and privacy.

> **Trap:** Audit Manager collects evidence about your own use of AWS. The compliance reports of AWS itself come from AWS Artifact.
