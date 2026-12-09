---
title: Well-Architected Tool
level: foundational
order: 20
facts:
  - id: tool
    text: The AWS Well-Architected Tool provides a consistent process for measuring an architecture against AWS best practices from the Well-Architected Framework.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html#tool
  - id: helps
    text: The tool helps document decisions, recommends improvements based on best practices, and guides workloads toward being more reliable, secure, efficient and cost-effective.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html#tool
  - id: custom-lenses
    text: Custom lenses let you measure a workload against your own best practices, with questions specific to a technology or to your governance needs.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html#tool
  - id: output
    text: A Well-Architected Tool review is a guided self-review that produces identified risks (high and medium risk issues) and an improvement plan; milestones track progress over time.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/well-architected.html#well-architected
  - id: agent
    text: Well-Architected optimization, integrated with AWS Ops Agent as of December 2026, analyzes deployed resources and IaC templates with AI and returns prioritized recommendations, automation scripts and updated templates.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/well-architected.html#well-architected
  - id: audience
    text: Customers use the tool to document architectures, provide product launch governance, and understand and manage the risks in their technology portfolio.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html#tool
  - id: sustainability-console
    text: "The AWS Sustainability console shows the estimated carbon emissions and water allocation from an account's AWS usage, broken down by AWS Region, service and, for emissions, scope; data for each month is published the following month."
    source: https://docs.aws.amazon.com/sustainability/latest/userguide/what-is-sustainability.html#sustainability-features
  - id: sustainability-organizations
    text: "Signed in to an AWS Organizations management account, AWS Sustainability reports the consolidated impact of the member accounts; a member account sees only its own data."
    source: https://docs.aws.amazon.com/sustainability/latest/userguide/what-is-sustainability.html#related-services
cards:
  - id: well-architected-011
    q: Which AWS service reviews a workload against the AWS Well-Architected Framework and produces an improvement plan?
    a: The AWS Well-Architected Tool. It guides a self-review, lists high and medium risk issues, and builds an improvement plan.
    facts: [tool, output]
  - id: well-architected-012
    q: "A company wants to document the architecture decisions for a workload and get improvement recommendations based on AWS best practices. Which AWS service fits?"
    a: "The AWS Well-Architected Tool. It documents decisions and recommends improvements based on the Well-Architected Framework."
    facts: [helps]
  - id: well-architected-013
    q: "Besides reviewing a single workload, what can an organization use the AWS Well-Architected Tool for?"
    a: "Documenting its architectures, governing product launches, and understanding and managing the risks across its technology portfolio."
    facts: [audience]
  - id: well-architected-014
    q: Does the AWS Well-Architected Tool change a workload's resources to fix the risks it finds?
    a: No. It is a guided self-review that documents risks and an improvement plan; you make the changes.
    trap: true
    facts: [output, tool]
  - id: well-architected-026
    q: "Who carries out a review in the AWS Well-Architected Tool?"
    a: "The customer's own team. The tool guides a self-review and produces the risks and an improvement plan."
    facts: [output]
revised:
  - date: 2026-12-03
    note: AWS Well-Architected Agent (preview) is now Well-Architected optimization (integrated with AWS Ops Agent).
    cards: []
  - date: 2026-12-09
    note: Well-Architected optimization joined AWS Ops Agent in December 2026, not November.
---
The AWS Well-Architected Tool runs Well-Architected Framework reviews in the AWS console. You answer the questions for a workload, and the tool lists the risks and an improvement plan.

### How it works

1. Define a workload in the tool.
2. Answer the review questions for each pillar. Lenses supply the questions; custom lenses add your own.
3. Read the result: high risk issues (HRIs), medium risk issues (MRIs) and an improvement plan.
4. Save a milestone, make improvements, and review again to track progress.

Well-Architected optimization, integrated with AWS Ops Agent, takes another approach: it analyzes deployed resources and IaC templates with AI and proposes fixes. The two can be used together.

### Exam cues

- If the question says review a workload against AWS best practices, think AWS Well-Architected Tool.
- If the question says add company-specific best practices to reviews, think custom lenses.
- If the question says track improvement over time, think milestones.
- If the question says measure the carbon emissions of AWS usage, think the AWS Sustainability console, because it estimates emissions by Region and service.

### Remember

- The tool documents decisions and risks; it does not change resources.
- Results: high and medium risk issues plus an improvement plan.

> **Trap:** The Well-Architected Tool is not AWS Trusted Advisor. Trusted Advisor runs automated checks on your account; the WA Tool guides a review of a workload's design.
