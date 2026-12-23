---
title: Assessments, frameworks and evidence
level: associate
order: 10
facts:
  - id: assessment
    text: An Audit Manager assessment is based on a framework, a grouping of controls, and automatically collects evidence from the AWS accounts you put in scope.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/concepts.html
  - id: frameworks
    text: You can build an assessment from a standard framework with prebuilt control sets for a compliance standard, or from a custom framework you define.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/concepts.html
  - id: continuous
    text: Evidence collection is ongoing from when the assessment is created until you set the assessment, or a single control, to inactive.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/concepts.html
  - id: report
    text: An assessment report is generated from an assessment and summarizes selected evidence, linked to evidence folders organized by control.
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/concepts.html
  - id: manual-evidence
    text: "AWS Audit Manager accepts manual evidence as files imported from Amazon S3, files uploaded through a browser, or free-form text."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/upload-evidence.html#upload-evidence-key-points
  - id: evidence-finder-results
    text: "AWS Audit Manager evidence finder lets you review evidence matching search criteria and generate an assessment report or export the results as CSV."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/viewing-search-results-in-evidence-finder.html
  - id: closed
    text: "AWS Audit Manager takes no new customers, with new setups stopped since April 30, 2026; current users keep it."
    source: https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html
cards:
  - id: audit-manager-001
    q: An auditor asks for continuously collected evidence that AWS resources meet a compliance framework. Which service collects it automatically?
    a: "AWS Audit Manager, through an assessment based on a framework. It is closed to new customers since April 30, 2026."
    facts: [assessment, closed]
  - id: audit-manager-002
    q: Which Audit Manager framework type fits a company-specific control set?
    a: A custom framework. Standard frameworks have prebuilt controls for a specific standard.
    facts: [frameworks]
  - id: audit-manager-003
    q: How do you stop Audit Manager evidence collection?
    a: Set the assessment, or one control, to inactive. Collection otherwise continues.
    facts: [continuous]
  - id: audit-manager-004
    q: Which Audit Manager output do you hand to an auditor?
    a: The assessment report, built from selected evidence.
    facts: [report]
  - id: audit-manager-005
    q: "An AWS Audit Manager control requires evidence from an on-premises process that cannot be collected automatically. How can the auditor include it?"
    a: "Add manual evidence: import a file from S3, upload a file through the browser, or enter a text response."
    facts: [manual-evidence]
  - id: audit-manager-006
    q: "An auditor using AWS Audit Manager needs a report containing only evidence matching selected search criteria. Which feature fits?"
    a: "Evidence finder. Review the matching evidence and generate an assessment report from those results; CSV export is also available."
    facts: [evidence-finder-results]
revised:
  - date: 2026-12-22
    note: "AWS Audit Manager is closed to new customers since April 30, 2026."
    cards: [audit-manager-001]
---
AWS Audit Manager automates evidence gathering for audits. Mental model: a framework defines the controls, an assessment collects proof for them.

### How it works

1. Choose a standard or custom framework.
2. Create an assessment and scope the accounts.
3. Audit Manager gathers evidence and attaches it to controls. Add manual evidence when automation cannot collect it: import from S3, upload through the browser, or enter text.
4. Review the evidence and generate the assessment report. Use evidence finder to select matching evidence for a report or export search results as CSV.

### Exam cues

- If the question says automate audit evidence collection, think Audit Manager.
- If the question says download compliance reports from AWS itself, think AWS Artifact.

### Remember

- Manual evidence can come from S3, a browser file upload, or text. Evidence finder can generate a report from matching evidence.
- Framework, assessment, evidence, report.
- Closed to new customers since April 30, 2026.
- Collection is continuous until inactive.

> **Trap:** Audit Manager collects evidence. It does not make resources compliant. Config and Security Hub detect and remediate.
