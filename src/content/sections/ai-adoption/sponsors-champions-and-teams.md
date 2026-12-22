---
title: Sponsors, champions and teams
level: foundational
order: 50
facts:
  - id: sponsor
    text: An AI center of excellence starts with senior sponsorship and empowered leadership.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: alignment
    text: The AI center of excellence mission is set with the executive sponsor and business unit
      leaders.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: champions
    text: Envision identifies internal AI champions to lead exploration of opportunities.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: team
    text: An AI center of excellence combines business, technical, legal, compliance and other relevant
      expertise.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: early-team
    text: Early AI squads need clear responsibilities and representatives from business, technology,
      security and governance.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: raci
    text: A RACI responsibility table distinguishes people doing work, the accountable role, advisers
      and those receiving updates.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/create-a-raci-or-rasci-matrix-for-a-cloud-operating-model.html
  - id: one-owner
    text: AWS migration guidance recommends one accountable team for each detailed task.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-foundation-playbook/team-org.html
  - id: escalation
    text: Regular reporting to aligned business executives helps resolve escalated AI initiative
      challenges.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: active-sponsor
    text: An effective executive sponsor stays visible throughout, removes blockers, enforces accountability, makes trade-offs quickly and settles conflicts between functions.
    source: https://aws.amazon.com/blogs/publicsector/why-executive-sponsorship-is-a-top-driver-of-aws-transformation-success/
  - id: shared-goals
    text: Shared objectives and key results (OKRs) give leaders of different functions a common goal and push them to work together.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-caf-people-perspective/change-acceleration.html
  - id: champion-choice
    text: AWS rollout guidance advises choosing champions from different teams and roles, first for knowing the work of their team well and only then for technical skill.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
  - id: champion-support
    text: Champions need regular time for the role, direct contact with the platform team and with experts, and news when a problem they raised is fixed.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
cards:
  - id: ai-adoption-025
    q: A company has enthusiastic AI volunteers but no empowered leader or agreed mission. What should
      it establish?
    a: Executive sponsorship and a mission agreed with business leaders. Volunteers need direction and
      decision authority behind the initiative.
    facts:
      - sponsor
      - alignment
    trap: true
  - id: ai-adoption-026
    q: An AI initiative has an executive sponsor but little local participation. Which role can lead
      exploration within the organization?
    a: AI champions. They help lead internal exploration of opportunities.
    facts:
      - champions
  - id: ai-adoption-027
    q: A team building an enterprise AI capability includes only technical specialists. Which change
      gives it the required breadth?
    a: Include business, legal and compliance expertise alongside technical staff. The capability needs
      more than technical judgment.
    facts:
      - team
  - id: ai-adoption-028
    q: Several teams advise on an AI release, but each assumes another owns approval. What should the
      responsibility model clarify?
    a: A single accountable owner for the decision. Consultation and delivery roles should be
      distinguished from accountability.
    facts:
      - raci
      - one-owner
    trap: true
  - id: ai-adoption-029
    q: How does a RACI responsibility table distinguish the accountable role from those consulted?
    a: The accountable role ensures completion; consulted participants provide expertise or opinions.
    facts:
      - raci
  - id: ai-adoption-030
    q: An AI initiative repeatedly stalls when a cross-department problem needs senior intervention.
      What working practice should the sponsor establish?
    a: Regular reporting with aligned business executives. Familiarity with the initiative helps leaders
      resolve escalated issues.
    facts:
      - escalation
  - id: ai-adoption-088
    q: An executive praises an AI program at its launch but does not act when two departments disagree about resources. What is missing?
    a: Active sponsorship. The sponsor needs the authority and the presence to decide between them.
    trap: true
    facts: [active-sponsor]
  - id: ai-adoption-089
    q: One executive supports an AI program that also needs staff from three other functions. Their leaders were never consulted. What should happen before work starts?
    a: Align the leaders of all needed functions on shared goals. One sponsor does not commit the other functions.
    trap: true
    facts: [shared-goals, alignment]
  - id: ai-adoption-090
    q: A company picks its most technical engineers as AI champions for every department. What would be a better basis for the choice?
    a: How well people know the work of their team. Colleagues learn from someone who does the same job.
    trap: true
    facts: [champion-choice]
  - id: ai-adoption-091
    q: AI champions have a title but no time for the role and nobody to pass questions to. What do they need?
    a: Regular time for the role and a direct line to the platform team and experts.
    facts: [champion-support]
---
An executive sponsor supplies senior backing and decision authority for an AI initiative. Champions lead exploration inside the organization. A cross-functional team brings together the expertise needed to turn opportunities into governed business capabilities.

### How it works

1. Secure a sponsor and agree on the mission with business leaders.
2. Identify champions who can lead exploration within the organization.
3. Form a team with business and technical expertise. Include legal and compliance participation where those responsibilities apply.
4. Document who owns each decision and task. Keep executive reporting active so issues can be escalated.

A RACI table records four roles: responsible, accountable, consulted and informed. Use a single accountable owner per decision to avoid ambiguous approval.

| Role | Contribution |
|---|---|
| Executive sponsor | Senior backing, an agreed mission and decisions when functions disagree |
| AI champion | Internal exploration, help for colleagues and reports of problems |
| Business specialist | Business needs and expected outcomes |
| Technical specialist | Technical capability and delivery |
| Legal and compliance | Legal obligations and policy requirements |

### Exam cues

- If the question says enthusiasm without authority, think executive sponsorship, because the initiative needs empowered leadership.
- If the question says other functions were never consulted, think shared goals among their leaders, because one sponsor cannot commit them.
- If the question says champions have no time or support, think a regular slot and a route to experts, because a title alone changes nothing.
- If the question says nobody owns approval, think explicit accountability, because many advisers do not create a decision owner.
- If the question says engineers make every enterprise AI decision alone, think cross-functional participation, because business and compliance expertise also matter.

### Remember

- Sponsor and champion are different roles: the sponsor brings authority, the champion brings trust among colleagues.
- Responsible performs the work; accountable ensures it gets done.
- Regular executive reporting supports escalation.

> **Trap:** Assigning everyone as accountable can leave a decision without a clear owner.
