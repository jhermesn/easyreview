---
title: Findings, standards, and Config dependency
level: associate
order: 10
facts:
  - id: cspm-purpose
    text: Security Hub CSPM collects security findings across services and accounts and evaluates resources against security standards.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html#what-is-securityhub
  - id: finding
    text: A finding records a security check or security-related detection.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-concepts.html#securityhub-concepts
  - id: finding-origin
    text: Control findings come from CSPM security checks; integrations provide other findings.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-concepts.html#securityhub-concepts
  - id: asff
    text: "Security Hub CSPM normalizes findings into AWS Security Finding Format (ASFF), a JSON structure derived from JSON Schema."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format.html
  - id: standards
    text: CSPM supports AWS Foundational Security Best Practices and standards based on CIS, PCI DSS, and NIST frameworks; a standard groups security controls.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html#what-is-securityhub
  - id: control-config
    text: Most AWS control checks use service-linked AWS Config rules that evaluate recorded resource configuration.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-setup-prereqs.html#securityhub-setup-prereqs
  - id: manual-config
    text: With CSPM enabled without Security Hub, manually enable AWS Config recording for the resource types required by enabled controls in every participating account and Region.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-setup-prereqs.html#manual-config-setup
  - id: service-recorder
    text: When both CSPM and Security Hub are enabled, CSPM automatically creates AWSConfigurationRecorderForSecurityHubCSPM for the required control resources in each applicable account and Region.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-setup-prereqs.html#service-linked-config-recorder
  - id: recorder-date
    text: AWS added guidance for the CSPM service-linked configuration recorder in May 2026.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/doc-history.html#doc-history
  - id: daily-recording
    text: Daily AWS Config recording can delay change-triggered control findings until the 24-hour recording period ends.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-setup-prereqs.html#config-resource-recording
  - id: enable-default
    text: EnableSecurityHub defaults EnableDefaultStandards to true; false enables CSPM without its automatically enabled standards.
    source: https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_EnableSecurityHub.html#API_EnableSecurityHub_RequestBody
  - id: default-standards
    text: EnableSecurityHub automatically enables AWS Foundational Security Best Practices and CIS AWS Foundations Benchmark v1.2.0 unless opted out.
    source: https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_EnableSecurityHub.html#API_EnableSecurityHub
  - id: config-integration
    text: Activate the AWS Config integration to ingest managed and custom Config rule evaluations as CSPM findings through EventBridge.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-internal-providers.html#securityhub-internal-providers
  - id: provider-services
    text: GuardDuty, Inspector, Macie, Firewall Manager, and IAM Access Analyzer can send findings to CSPM.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-internal-providers.html#securityhub-internal-providers
  - id: third-party-findings
    text: "Security Hub CSPM also receives findings from supported third-party security products and can send its findings to other AWS services and supported third-party products."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html
  - id: patch-findings
    text: Systems Manager Patch Manager can send patch compliance findings to Security Hub CSPM.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-internal-providers.html#securityhub-internal-providers
  - id: control-scores
    text: "Security Hub CSPM security checks create control findings, and control statuses determine both an overall security score and scores for individual standards."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-controls-finding-generation.html
  - id: finding-retention
    text: "Security Hub CSPM expires active findings after 90 days without an update and archived findings after 30 days without an update; findings can be exported to S3 for longer retention."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings.html
  - id: post-enable
    text: "Security Hub CSPM collects only findings generated after it is enabled; it does not backfill findings generated earlier."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html#securityhub-get-started
  - id: s3-public-access-controls
    text: "Security Hub CSPM controls S3.1, S3.2, S3.3, and S3.8 check account-level S3 Block Public Access settings, public read access, public write access, and bucket-level Block Public Access settings, respectively, for S3 general purpose buckets."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/s3-controls.html#s3-1
  - id: org-delegated-admin
    text: "The AWS Organizations management account can designate a delegated administrator for Security Hub CSPM."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/designate-orgs-admin-account.html
  - id: org-auto-enable
    text: "With local configuration and automatic enablement of default standards turned on, Security Hub CSPM enables new organization member accounts and the default standards in the current Region."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/accounts-orgs-auto-enable.html
  - id: org-standards
    text: "For organization-wide nondefault standards or selected accounts, AWS recommends declarative policies."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/accounts-orgs-auto-enable.html
  - id: org-wide-policies
    text: "To set Security Hub CSPM standards for existing and new accounts of an organization, AWS recommends declarative policies in AWS Organizations. The older central configuration, managed by a delegated administrator, is a legacy feature."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/central-configuration-intro.html
cards:
  - id: security-hub-041
    q: "A security team wants to assess S3 public access and Block Public Access settings against security controls. Which AWS service can run these checks?"
    a: "Use AWS Security Hub CSPM security controls to check public read and write access and account and bucket Block Public Access settings."
    facts: [cspm-purpose, s3-public-access-controls]
  - id: security-hub-001
    q: Which prerequisite supports most AWS Security Hub CSPM control checks when CSPM is enabled without Security Hub?
    a: Enable AWS Config and record the resource types required by the controls in each participating account and Region. When both CSPM and Security Hub are enabled, CSPM creates a service-linked recorder automatically.
    facts:
      - control-config
      - manual-config
      - service-recorder
  - id: security-hub-002
    q: What does AWS Security Hub CSPM add to findings from GuardDuty, Inspector, and Macie?
    a: A consolidated view using ASFF and security control checks grouped into standards such as FSBP, CIS, PCI DSS, and NIST.
    facts:
      - cspm-purpose
      - asff
      - standards
      - provider-services
  - id: security-hub-007
    q: "Where do AWS Security Hub CSPM control findings and other findings originate?"
    a: "Control findings come from CSPM security checks; integrations provide other findings."
    facts: [finding-origin]
  - id: security-hub-010
    q: "Does AWS Security Hub CSPM backfill findings generated before it was enabled?"
    a: "No. It collects only findings generated after enablement."
    trap: true
    facts: [post-enable]
  - id: security-hub-011
    q: "A team wants AWS Config rule evaluations included in AWS Security Hub CSPM findings. Which integration should it activate?"
    a: "The AWS Config integration sends managed and custom rule evaluations as CSPM findings through EventBridge."
    facts:
      - config-integration
  - id: security-hub-033
    q: "Can AWS Security Hub CSPM receive findings from third-party security products?"
    a: "Yes. It receives findings from supported third-party products and can send findings to other AWS services and supported third-party products."
    facts: [third-party-findings]

  - id: security-hub-036
    q: "An AWS Security Hub CSPM team needs to assess compliance across all enabled controls and within each standard. What results does CSPM provide?"
    a: "Control findings and security scores. Check results determine control status, which feeds the overall score and per-standard scores."
    facts: [control-scores]
  - id: security-hub-037
    q: "An incident team needs AWS Security Hub CSPM findings retained beyond their built-in expiration periods. What should it design?"
    a: "Export findings to Amazon S3. CSPM deletes active findings after 90 days without updates and archived findings after 30 days without updates."
    facts: [finding-retention]
  - id: security-hub-038
    q: "Which AWS Systems Manager capability can send patch compliance findings to AWS Security Hub CSPM?"
    a: "Patch Manager can send patch compliance findings to Security Hub CSPM."
    facts: [patch-findings]
  - id: security-hub-043
    q: "With local configuration, how can an organization enable Security Hub CSPM and default standards automatically for new member accounts?"
    a: "Turn on automatic enablement of default standards. Security Hub CSPM enables new organization member accounts and the default standards in the current Region."
    facts: [org-auto-enable]
  - id: security-hub-046
    q: "Every current and future account of an organization must have the same Security Hub CSPM standards. What fits, and why not a setup per account?"
    a: "A Security Hub CSPM declarative policy attached to the organization root.\nIt covers existing and new accounts. A setup per account misses each account that joins later."
    facts: [org-wide-policies]
diagrams:
  - id: security-hub-config-integration
    title: Config rule results imported as CSPM findings
    width: 1040
    height: 340
    nodes:
      - id: config
        label: AWS Config
        icon: config
        x: 20
        y: 70
        w: 180
        h: 86
        sub: managed and custom rules
        tone: mgmt
      - id: bus
        label: EventBridge
        icon: eventbridge
        x: 350
        y: 70
        w: 180
        h: 86
        sub: rule evaluations
        tone: integration
      - id: hub
        label: Security Hub CSPM
        icon: security-hub
        x: 690
        y: 70
        w: 180
        h: 86
        sub: ASFF findings
        tone: security
    edges:
      - from: config
        to: bus
        step: 1
      - from: bus
        to: hub
        step: 2
    steps:
      - AWS Config publishes rule evaluations after CSPM enablement.
      - The active Config integration converts evaluations to ASFF findings; CSPM control checks use a separate service-linked rule path.
revised:
  - date: 2026-12-10
    note: "Added security scores, finding retention, JSON-based ASFF, and the limit on findings from before enablement."
    cards: ["security-hub-010"]
  - date: 2026-11-23
    note: The integration card now tests supported third-party findings.
    cards: [security-hub-033]
  - date: 2026-11-23
    note: The standards card now tests the common finding format.
    cards: [security-hub-010]
  - date: 2026-11-23
    note: The finding card now tests the origin of control and integration findings.
    cards: [security-hub-007]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [security-hub-010, security-hub-038]
  - date: 2026-12-11
    note: "Flashcards that went beyond this section's depth were rewritten to test a different fact."
    cards: [security-hub-038]
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [security-hub-041]
---
Security Hub CSPM findings and standards build on its basic security overview. A finding is a record of a security check or detection. A control is one security check requirement; a standard groups related controls. CSPM uses AWS Security Finding Format (ASFF), a shared structure for findings from different sources.

### How it works

1. Enable CSPM in the accounts and Regions that need coverage. The `EnableSecurityHub` API enables AWS Foundational Security Best Practices (FSBP) and CIS AWS Foundations Benchmark v1.2.0 by default. Set `EnableDefaultStandards: false` to opt out of those standards while keeping CSPM enabled.
2. Enable the standards and controls you need. Supported frameworks include CIS, PCI DSS, and NIST, which define sets of security requirements. Most AWS control checks use service-linked Config rules, rules created for the service to evaluate resource settings.
3. Provide the required resource recording. With CSPM alone, manually configure AWS Config in each participating account and Region. With both CSPM and Security Hub enabled, CSPM creates `AWSConfigurationRecorderForSecurityHubCSPM` automatically.
4. Receive findings from integrations such as GuardDuty, Inspector, Macie, Firewall Manager, and IAM Access Analyzer.

AWS added service-linked recorder guidance in May 2026. For older scenarios or CSPM-only setups, keep the manual Config prerequisite in mind. A configuration recorder is the component that captures resource settings.

| Requirement | Mechanism | What it provides |
|---|---|---|
| Check AWS resource settings | CSPM controls backed by service-linked Config rules | Control findings |
| Collect findings from other security tools | Product integrations | Findings in a common format |

Control findings drive the security scores across enabled controls and within each standard. CSPM uses JSON-based AWS Security Finding Format (ASFF) for findings. It does not backfill findings from before enablement. Export findings to S3 for retention beyond the active and archived finding expiration periods.

The Organizations management account can designate a CSPM delegated administrator. For new accounts, automatic enablement turns on the default standards in the current Region. Use declarative policies for other standards or selected accounts.

### Exam cues

- If the question says enable CSPM for new organization accounts, think organization automatic enablement, because it enables CSPM and default standards in the current Region.
- If the question says check public access to S3 general purpose buckets, think CSPM controls S3.1, S3.2, S3.3, and S3.8, because they assess Block Public Access settings and public read or write access.
- If the question says CSPM without Security Hub has missing control evaluations, think required Config recording, because most AWS controls need recorded resource settings.
- If the question says collect integration findings without default standards, think `EnableDefaultStandards: false`, because CSPM can be enabled without automatically enabling those standards.

### Remember

- API default: `EnableDefaultStandards` is `true`.
- API default standards: FSBP and CIS AWS Foundations Benchmark v1.2.0.
- Manual recording: cover required resource types in every applicable account and Region.
- Both services enabled: CSPM creates the service-linked recorder automatically.
- Findings also arrive from supported third-party products.
- Organization-wide standards: declarative policies, not account by account.

> **Trap:** CSPM alone needs manual Config recording for the required resource types. The automatic service-linked recorder applies when both CSPM and Security Hub are enabled.
