---
title: Threat modeling and risk decisions
level: professional
order: 30
facts:
  - id: threat-register
    text: AWS advises keeping a current register of potential threats and their mitigations, prioritized and mapped across prevention, detection and response.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01-bp06.html
  - id: threat-early
    text: Model threats early in design, when mitigations cost least, and revisit the model when the workload or its threats change.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01-bp06.html
  - id: threat-four
    text: Shostack's four questions ask what you are working on, what can go wrong, what to do about it and whether you did a good job.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01-bp06.html
  - id: threat-diagram
    text: A data flow diagram, with written assumptions and scope, is a way to describe the system being modeled.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01-bp06.html
  - id: threat-stride
    text: "STRIDE is a prompt for six kinds of threat: spoofing, tampering, repudiation, disclosure of information, denial of service and privilege elevation."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01-bp06.html
  - id: threat-owner
    text: Every identified threat needs a chosen mitigation and an owner, split according to shared responsibility.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01-bp06.html
  - id: threat-composer
    text: Threat Composer helps write threat statements, generate readable and machine-readable threat models and find coverage gaps.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01-bp06.html
  - id: threat-aws-part
    text: AWS is in charge of everything from the virtualization layer and host OS down to the physical facilities.
    source: https://aws.amazon.com/compliance/shared-responsibility-model/
  - id: threat-agent
    text: AWS Security Agent builds threat models from design documents, source code or both.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/what-is.html
  - id: threat-hri
    text: The Well-Architected Framework rates findings as high or medium risk issues, and milestones mark the state of a workload as it changes.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html
cards:
  - id: shared-responsibility-018
    q: A team has a finished AWS design and wants to start a threat model. What does Shostack's four-question frame ask first?
    a: "**What are we working on?**\nAgree on the system, its data flows, assumptions and scope before listing threats."
    facts: [threat-four, threat-diagram]
  - id: shared-responsibility-019
    q: When should a team threat model an AWS workload, only once before launch or at other times?
    a: "Start early in design and revisit it.\nUpdate it when the workload or its threats change."
    trap: true
    facts: [threat-early]
  - id: shared-responsibility-020
    q: In a STRIDE threat model of an AWS application, a user denies having performed an action. Which category is this?
    a: "**Repudiation**."
    facts: [threat-stride]
  - id: shared-responsibility-021
    q: A threat model lists many threats for an AWS workload. What must happen before the list is useful?
    a: "**Prioritize** them and assign each a mitigation and an owner, kept in a register."
    facts: [threat-register, threat-owner]
  - id: shared-responsibility-022
    q: A threat model for an application on AWS includes physical intrusion into a data center. Whose mitigation is it?
    a: "**AWS's**, under the shared responsibility model.\nYour threats remain in configuration, code and data."
    facts: [threat-aws-part, threat-owner]
  - id: shared-responsibility-023
    q: Which AWS tool helps write threat statements and show gaps in a threat model's coverage?
    a: "**Threat Composer**."
    facts: [threat-composer]
  - id: shared-responsibility-024
    q: A team runs an AWS Well-Architected review and wants to show that risks fell after fixes. What records the progress?
    a: "Save **milestones** of the workload and compare the high and medium risk issues."
    facts: [threat-hri]
---

Threat modeling looks for what could go wrong in a system and settles the response before an attacker finds it. It turns security work into a prioritized list instead of a set of guesses.

### How it works

1. Describe the system, for example with a data flow diagram. Mark trust boundaries, the points where data crosses into a different level of trust, such as account or internet edges.
2. Brainstorm threats, using STRIDE as a prompt.
3. Prioritize them and choose mitigations across prevention, detection and response.
4. Record each mitigation and its owner in a register, separating AWS's part from yours.
5. Check the quality of the model, and revisit it when the system or threats change.

| Question | Output |
| --- | --- |
| What are we working on? | Diagram, assumptions, scope |
| What can go wrong? | Threat list |
| What are we going to do? | Mitigations with owners |
| Did we do a good job? | Review and improvements |

### Exam cues

- If the question says find design flaws before building, think threat modeling, because fixes are cheapest then.
- If the question says STRIDE, match the described event to one of the six categories.
- If the question says tool for authoring a threat model, think Threat Composer, or AWS Security Agent to generate one from documents or code.
- If the question says facility or hypervisor threat, think AWS's responsibility.

### Remember

- STRIDE letters: Spoofing, Tampering, Repudiation, Information disclosure, DoS, Elevation of privilege.
- A register of threats and mitigations stays current.

> **Trap:** A threat model done once before launch is not finished. A changed architecture changes the threats.
