---
title: Managing shadow AI
level: foundational
order: 60
facts:
  - id: unmanaged-use
    text: Employees' use of consumer AI outside organizational oversight creates uncontrolled data risks.
    source: https://docs.aws.amazon.com/whitepapers/latest/navigating-security-landscape-genai/shadow-generative-ai.html
  - id: ban-pressure
    text: Blanket bans and slow organizational AI adoption can drive employees toward consumer AI applications.
    source: https://docs.aws.amazon.com/whitepapers/latest/navigating-security-landscape-genai/shadow-generative-ai.html
  - id: sanctioned-tools
    text: Providing authorized AI tools can reduce shadow use and improve visibility into workforce adoption.
    source: https://docs.aws.amazon.com/whitepapers/latest/navigating-security-landscape-genai/shadow-generative-ai.html
  - id: tool-status
    text: The AIB-C01 guide calls for visible tool classifications such as approved, blocked and under evaluation to reduce shadow AI risk.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain1.html#ai-business-strategist-01-domain1-task2
  - id: responsive-path
    text: Responsive approvals and self-service access help make governed AI use more attractive than unauthorized use.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/what-needs-to-be-governed.html#mitigating-shadow-ai
  - id: registry
    text: Central AI asset registers should record ownership, business purpose, permissions and approval processes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/what-needs-to-be-governed.html#agent-tool-and-mcp-registry-management
  - id: monitoring
    text: Shadow AI controls should include policy violation monitoring and detection of unauthorized use on employee devices.
    source: https://docs.aws.amazon.com/whitepapers/latest/navigating-security-landscape-genai/shadow-generative-ai.html
  - id: allowed-data
    text: Each enterprise AI application needs a stated classification of the data that staff may use with it, reflected in the data policy and in training.
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
  - id: terms-check
    text: Before a consumer AI service is used, the organization should read its terms to learn who can access the data, how prompts and outputs may be used and who owns the output.
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
  - id: terms-change
    text: Consumer AI terms and privacy policies can change with little notice, so an organization needs a way to monitor them and adjust its use.
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
  - id: explain-path
    text: Communication should tell employees why AI governance exists and how to reach approved resources.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/what-needs-to-be-governed.html#mitigating-shadow-ai
cards:
  - id: ai-security-governance-034
    q: Employees use personal AI accounts after their company bans all AI tools. What response best addresses the cause of shadow AI?
    a: Offer approved alternatives with a responsive access path, alongside monitoring. A ban can push demand into unmanaged tools.
    trap: true
    facts: [ban-pressure, sanctioned-tools, responsive-path, monitoring]
  - id: ai-security-governance-035
    q: Teams cannot tell whether an AI tool is permitted or still being assessed. What should governance publish?
    a: A visible tool register showing approved, blocked and under evaluation states. Clear classification reduces uncertainty about permitted tools.
    facts: [tool-status, registry]
  - id: ai-security-governance-036
    q: A company provides an approved AI assistant and assumes unauthorized use will stop. What control is still needed?
    a: Monitor policy violations and unauthorized tool use. Approved tools reduce shadow use but do not replace detection.
    trap: true
    facts: [sanctioned-tools, monitoring]
  - id: ai-security-governance-037
    q: An employee needs an AI tool that the company has not assessed. Which governance path reduces the incentive to use a personal account?
    a: A responsive review and access process. Make the governed path practical while the tool's status remains visible.
    facts: [responsive-path, tool-status]
  - id: ai-security-governance-038
    q: Why is shadow AI a data governance concern when employees are only trying to improve productivity?
    a: It creates data use outside organizational oversight. Good intentions do not provide control over information submitted to consumer tools.
    facts: [unmanaged-use]
  - id: ai-security-governance-039
    q: Beyond an AI asset's name, which register details help an organization understand responsibility and permitted use?
    a: Ownership, business purpose, permissions and approval processes. These details make responsibility and access boundaries visible.
    facts: [registry]
  - id: ai-security-governance-078
    q: Employees know which AI tools are approved but still ask what information they may enter. What should each entry in the tool register add?
    a: The data categories allowed and the conditions of use, plus a contact for doubtful cases. Approval of a tool does not cover every kind of data.
    facts: [allowed-data, explain-path]
  - id: ai-security-governance-079
    q: What should a company check in an AI tool's terms before approving it?
    a: "- Who can access the data\n- How prompts and outputs may be used, for example for training\n- Who owns the output"
    facts: [terms-check]
  - id: ai-security-governance-080
    q: The provider of an approved AI tool changes its data use terms. Does the approval still stand?
    a: Not automatically. Reassess the permitted data and uses, update the register and tell the affected staff without waiting for an incident.
    trap: true
    facts: [terms-change, allowed-data]
  - id: ai-security-governance-081
    q: To stop shadow AI, one manager proposes annual training and another wants each team lead to approve tools. Why are both weaker than a central register?
    a: Training does not say whether a specific tool is allowed, and separate approvals give inconsistent answers. A central register with a request route gives everyone the same current answer.
    facts: [registry, tool-status, responsive-path]
---
Shadow AI is AI use outside the organization's oversight. Employees may turn to consumer tools when approved options are missing or slow to obtain, leaving the organization with unmanaged data risks.

### How it works

1. Maintain a tool register with visible evaluation states. Record the owner, business purpose, permissions and approval process for governed assets.
2. Provide approved tools that address workforce needs.
3. State the data allowed in each approved tool, after reading its terms on data use and output ownership.
4. Make review and access requests responsive and easy to follow. Tell employees where to find the register.
5. Monitor policy violations and unauthorized use, including use on employee devices.
6. Watch for changes in the terms of approved tools and reassess when they change.

| Register state | What the status communicates |
|---|---|
| Approved | The tool has authorization for its stated use |
| Blocked | The tool is not permitted |
| Under evaluation | Assessment is still in progress |

### Exam cues

- If the question says a ban led to personal AI accounts, think approved alternatives and responsive approvals, because unmet demand can move outside oversight.
- If the question says employees cannot tell which tools are allowed, think a visible register, because classification makes authorization clear.
- If the question says a provider changed its terms, think reassessment, because the approval was based on the old terms.
- If the question says an approved tool has launched, think continued monitoring, because providing tools and detecting violations are complementary controls.

### Remember

- Make approved use practical and visible.
- Track approval status, allowed data and asset ownership.
- Monitor unauthorized use after providing alternatives.

> **Trap:** Shadow AI often signals a missing or slow approved route. Treating it only as misconduct leaves the cause in place.

> **Trap:** A blanket ban can increase hidden use. Pair clear boundaries with a usable approved route.
