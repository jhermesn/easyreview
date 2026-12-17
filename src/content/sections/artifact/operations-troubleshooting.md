---
title: AWS Artifact operations and troubleshooting
level: associate
order: 30
facts:
  - id: pci-package-access
    text: AWS Artifact offers the AWS PCI DSS compliance package on demand, including its Attestation of Compliance and Responsibility Summary.
    source: https://aws.amazon.com/compliance/pci-faqs/
  - id: pci-customer-controls
    text: The AWS PCI DSS Responsibility Summary explains which PCI DSS controls the customer must address.
    source: https://aws.amazon.com/compliance/pci-faqs/
cards:
  - id: artifact-016
    q: An operator needs the AWS PCI DSS Attestation of Compliance and Responsibility Summary. Which service provides them on demand?
    a: AWS Artifact provides the PCI DSS compliance package containing both documents.
    facts: [pci-package-access]
  - id: artifact-017
    q: An operator downloaded the AWS PCI DSS package from AWS Artifact. Which document explains the customer's PCI DSS control responsibilities?
    a: The AWS PCI DSS Responsibility Summary.
    facts: [pci-customer-controls]
---
AWS Artifact supplies AWS compliance documents. Its PCI DSS package helps an operator find both the AWS attestation and the customer's control responsibilities.

### How it works

1. Open AWS Artifact and obtain the PCI DSS compliance package.
2. Use the Attestation of Compliance for AWS compliance information and the Responsibility Summary to identify customer control responsibilities.

### Exam cues

- If the question says obtain the AWS PCI DSS compliance package, think AWS Artifact, because it provides these documents on demand.
- If the question says identify the customer's PCI DSS controls, think the Responsibility Summary, because it explains the customer's responsibilities.

### Remember

- The PCI DSS package includes the Attestation of Compliance and Responsibility Summary.

> **Trap:** The AWS attestation does not replace the customer's PCI DSS control responsibilities.
