---
title: PCI DSS and HIPAA workloads end to end
level: professional
order: 80
facts:
  - id: regulated-accounts
    text: Putting sensitive data stores in dedicated accounts limits the people and processes that can reach them, which AWS calls particularly valuable for regulated information.
    source: https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/benefits-of-using-multiple-aws-accounts.html
  - id: regulated-baa-org
    text: In AWS Artifact, an organization can accept agreements such as a BAA for all accounts at once, covering existing and later member accounts.
    source: https://docs.aws.amazon.com/artifact/latest/ug/managing-agreements.html
  - id: regulated-hipaa-eligible
    text: In a HIPAA account you may use any AWS service, but process, store and transmit PHI only in HIPAA eligible services defined in the BAA.
    source: https://aws.amazon.com/compliance/hipaa-compliance/
  - id: regulated-hipaa-config
    text: Customers must still configure HIPAA eligible services in line with HIPAA requirements.
    source: https://aws.amazon.com/compliance/hipaa-eligible-services-reference/
  - id: regulated-pci-evidence
    text: AWS Artifact provides the AWS PCI DSS Attestation of Compliance and a Responsibility Summary that shows which controls are the customer's.
    source: https://aws.amazon.com/compliance/pci-dss-level-1-faqs/
  - id: regulated-tokenization
    text: With enough separation between the tokenization system and the applications, tokens can take systems out of assessment scope, while encrypted cardholder data usually keeps them in scope.
    source: https://aws.amazon.com/blogs/security/how-to-use-tokenization-to-improve-data-security-and-reduce-audit-scope/
  - id: regulated-payment-crypto
    text: AWS Payment Cryptography is a managed service for the cryptography and key management of payment processing, without dedicated payment HSMs to procure.
    source: https://docs.aws.amazon.com/payment-cryptography/latest/userguide/what-is.html
  - id: regulated-session
    text: Session Manager manages nodes without open inbound ports, bastion hosts or SSH keys, and supports logs of node access.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html
  - id: regulated-egress
    text: Network Firewall stateful domain list rule groups allow or deny traffic by domain name.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html
  - id: regulated-lock
    text: S3 Object Lock applies a write-once-read-many model that blocks deletes and overwrites of an object version for a set period or indefinitely.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
  - id: regulated-packs
    text: Custom AWS Config conformance packs of rules and remediation actions can be deployed across an organization.
    source: https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html
  - id: regulated-hub
    text: Security Hub CSPM has a PCI DSS standard with automated controls, and AWS recommends version 4.0.1.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/pci-standard.html
cards:
  - id: multi-account-strategy-060
    q: A company wants to shrink the set of people and systems that can touch regulated data on AWS. What account design helps?
    a: "Keep the regulated data stores in **dedicated accounts** with their own controls.\nFewer processes reach them than in a shared account."
    facts: [regulated-accounts]
  - id: multi-account-strategy-061
    q: Under a HIPAA Business Associate Addendum, may a team use a service that is not HIPAA eligible in the same AWS account?
    a: "Yes, as long as no PHI is processed, stored or sent through it.\nPHI belongs only in eligible services."
    trap: true
    facts: [regulated-hipaa-eligible]
  - id: multi-account-strategy-062
    q: An organization has many AWS accounts and more will be created. How do you accept a BAA once for all of them?
    a: "Accept it as an **organization agreement** in AWS Artifact from the organization.\nExisting and later member accounts are covered."
    facts: [regulated-baa-org]
  - id: multi-account-strategy-063
    q: A team stores PHI only in HIPAA eligible AWS services and has a BAA. Is the workload now compliant?
    a: "No. Eligibility and the BAA are prerequisites.\nThe customer must still configure the services to meet HIPAA requirements."
    trap: true
    facts: [regulated-hipaa-config]
  - id: multi-account-strategy-064
    q: An AWS application passes card numbers to many internal services. Should it encrypt or tokenize them to reduce PCI DSS scope?
    a: "**Tokenize** them early, with the token system well separated.\nSystems holding encrypted card data usually stay in scope."
    trap: true
    facts: [regulated-tokenization]
  - id: multi-account-strategy-065
    q: A payment processor needs PIN and card cryptographic operations on AWS without buying payment HSMs. Which service fits?
    a: "**AWS Payment Cryptography**."
    facts: [regulated-payment-crypto]
  - id: multi-account-strategy-067
    q: Instances in an AWS cardholder data environment may only reach a short list of external domains. Which control fits?
    a: "A **Network Firewall** stateful domain list rule group."
    facts: [regulated-egress]
  - id: multi-account-strategy-068
    q: Audit logs in a central AWS account must be impossible to overwrite or delete for a set number of years. Which S3 feature fits?
    a: "**S3 Object Lock** with a retention period."
    facts: [regulated-lock]
---

A regulated workload, such as one handling card data (PCI DSS) or protected health information (PHI, under HIPAA), needs the same layers in order: a small scope, the right agreements and services, protected data paths and evidence.

### How it works

1. Reduce scope: separate accounts for regulated data, and tokens instead of card numbers where possible.
2. Accept the BAA for HIPAA, and keep PHI in eligible services.
3. Close the network: private access and filtered outbound traffic.
4. Remove direct administration with Session Manager and keep its logs.
5. Encrypt data at rest and in transit, and classify it.
6. Keep audit logs immutable and check configuration continuously with conformance packs and Security Hub standards.
7. Give auditors AWS reports for the AWS side and your own configuration evidence for the rest.

| Technique | What happens to the value | Effect on scope |
| --- | --- | --- |
| Encryption | Reversible with the key | Data usually stays in scope |
| Tokenization | Replaced by a substitute with no exploitable value | Can remove downstream systems |

### Exam cues

- If the question says reduce the number of systems in PCI DSS scope, think tokenization and segmented accounts.
- If the question says BAA for every account, think organization agreement in AWS Artifact.
- If the question says administrators need access without inbound ports, think Session Manager.
- If the question says restrict egress by domain, think Network Firewall.
- If the question says logs must not be altered, think Object Lock.

### Remember

- PHI only in HIPAA eligible services, under a BAA.
- AWS reports cover AWS's part; your configuration is your evidence.
- Use the PCI DSS 4.0.1 standard in Security Hub CSPM.

> **Trap:** An eligible or compliant service does not make your workload compliant.
