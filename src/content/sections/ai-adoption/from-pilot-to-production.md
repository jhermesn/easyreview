---
title: From pilot to production
level: foundational
order: 90
facts:
  - id: gate
    text: Production approval should depend on objective criteria defined before the release decision.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-advancing.html
  - id: owner
    text: Launch includes a responsibility table and defined operational roles for AI services.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: governance
    text: Launch requires governance approvals and documented risk assessments.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: security
    text: Preproduction AI hardening includes security controls and tests before live release.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: support
    text: Launch requires tiered support and clear escalation paths.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: monitor
    text: Launch monitors model performance and safety-control violations with alerts.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: cost
    text: Launch tracks and improves operating costs and resource use.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: fallback
    text: An AI gateway can preserve service continuity by routing requests to alternative model
      capacity.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-architecting.html
  - id: feedback
    text: Preproduction feedback processes turn user-reported failures into test cases and evaluate
      fixes before release.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: value
    text: Launch includes regular performance reviews and analysis of customer feedback.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: load
    text: Preproduction work must show that an AI solution is reliable under realistic load, secure, compliant and safe for enterprise use.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-value.html
cards:
  - id: ai-adoption-049
    q: An AI pilot works well in a demonstration, but no team owns support or escalation. Should it
      enter production?
    a: Hold release until operational responsibilities and support are defined. A live service needs
      ongoing ownership beyond a demonstration.
    facts:
      - owner
      - support
      - gate
    trap: true
  - id: ai-adoption-050
    q: Executives want an AI service released to meet a deadline, although it fails agreed readiness
      criteria. What should determine the decision?
    a: The predefined criteria. Production approval should follow evidence of readiness rather than
      schedule pressure.
    facts:
      - gate
    trap: true
  - id: ai-adoption-051
    q: An AI release has governance approval but no safety monitoring or alerts. Which production
      requirement is missing?
    a: Monitoring of model performance and safety-control violations. Approval does not replace ongoing
      detection.
    facts:
      - governance
      - monitor
  - id: ai-adoption-052
    q: An AI service depends on model capacity that may become unavailable. What continuity measure
      should release planning consider?
    a: Alternative model capacity and request routing. A fallback provides another serving path when the
      primary path cannot meet demand.
    facts:
      - fallback
  - id: ai-adoption-053
    q: Users report a recurring failure after an AI launch. What should the improvement process do
      before releasing a fix?
    a: Convert the failure into an evaluation case and test the fix. Feedback must lead to checked
      improvements.
    facts:
      - feedback
  - id: ai-adoption-054
    q: What should an AI service owner review after launch to sustain its usefulness and affordability?
    a: Performance, customer feedback and operating costs. These reviews support continued service
      improvement.
    facts:
      - value
      - cost
  - id: ai-adoption-108
    q: An AI pilot answered well for twenty users. What must be shown before thousands of people depend on it?
    a: That results stay reliable and fast enough under a realistic volume of requests. A small pilot does not test that.
    trap: true
    facts: [load, gate]
diagrams:
  - id: adoption-production-gate
    title: Readiness evidence precedes live use
    width: 800
    height: 150
    nodes:
      - id: n0
        label: Pilot
        x: 20
        y: 35
        w: 155
        h: 50
        tone: neutral
      - id: n1
        label: Readiness review
        x: 215
        y: 35
        w: 155
        h: 50
        tone: neutral
      - id: n2
        label: Live service
        x: 410
        y: 35
        w: 155
        h: 50
        tone: neutral
      - id: n3
        label: Review feedback
        x: 605
        y: 35
        w: 155
        h: 50
        tone: neutral
    edges:
      - from: n0
        to: n1
        step: 1
      - from: n1
        to: n2
        step: 2
      - from: n2
        to: n3
        step: 3
    steps:
      - Prepare operational controls and security evidence.
      - Release only when agreed criteria are met.
      - Review performance and turn failures into evaluated fixes.
    facts:
      - gate
      - owner
      - security
      - feedback
      - value
---
A working pilot shows that an idea can work in a bounded setting. Production readiness asks whether a team can operate it as an ongoing business service. Entry criteria are the agreed conditions that must be met before live release.

### How it works

1. Define objective release criteria before the decision. Confirm operational ownership, governance approval and security testing.
2. Prepare support, escalation, monitoring and cost visibility. A fallback is an alternative serving path when the primary path cannot meet demand.
3. Approve release when the evidence meets the criteria.
4. Review performance, costs and user feedback after launch. Turn reported failures into evaluation cases and test changes before releasing them.

| Readiness area | Evidence for the release review |
|---|---|
| Ownership | Defined operational roles |
| Governance | Approvals and risk assessments |
| Security | Controls and preproduction tests |
| Reliability | Consistent results and response time at realistic volume |
| Service operation | Support, escalation and alerts |
| Cost | Tracking of operating expenses and resource use |
| Continuity | Alternative serving capacity where needed |
| Improvement | Feedback collection and evaluation of fixes |

Use the business measures already established for the initiative. The release review asks whether they will remain under review after launch.

### Exam cues

- If the question says a working demonstration without support ownership, think hold the release, because operational readiness is incomplete.
- If the question says a deadline conflicts with agreed criteria, think evidence-based approval, because pressure does not establish readiness.
- If the question says recurring user failures, think feedback into evaluation, because checked fixes address known problems.

### Remember

- Agree on criteria before deciding to release.
- Assign service ownership and support responsibilities.
- Continue performance, feedback and cost reviews after launch.

> **Trap:** A successful pilot does not replace production security tests, governance or operational support.

> **Trap:** Collecting feedback without evaluating fixes leaves the improvement process unfinished.
