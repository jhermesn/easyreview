---
title: Scaling and centers of excellence
level: foundational
order: 80
facts:
  - id: bounded
    text: Enterprise AI adoption should begin with limited projects that demonstrate business value.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: gradual
    text: Successful AI implementations should expand gradually with controls and support in place.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: coe
    text: An AI center of excellence coordinates AI work and connects business strategy with delivery.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: members
    text: An AI center of excellence brings together business, technical, compliance and other
      specialist perspectives.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: outputs
    text: A center of excellence supplies both guidance and capabilities such as training, tools and
      reusable templates.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: business
    text: The center of excellence and business unit leaders jointly define use cases and
      proof-of-concept success criteria.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: reuse
    text: A central repository of well-documented patterns and templates makes it easier for teams to start, reduces repeated work and improves consistency.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: continuity
    text: AI scaling decisions should preserve ongoing business operations and service performance.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain4.html
  - id: representative
    text: A true proof of concept pursues a known business objective, is tested in real situations and includes a path to deployment.
    source: https://aws.amazon.com/blogs/enterprise-strategy/generative-ai-getting-proofs-of-concept-to-production/
  - id: learnings
    text: Early AI projects should document their success metrics and what was learned, so later projects can use them.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: bottleneck
    text: Centralized AI governance can become a bottleneck as adoption grows; federated governance gives business units responsibility under shared standards.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/governance-models.html
cards:
  - id: ai-adoption-043
    q: A limited AI deployment shows value. Leaders propose replacing the process across the enterprise
      immediately. Which scaling decision fits?
    a: Expand in stages with controls and support. Proven value in one setting does not establish
      readiness everywhere.
    facts:
      - gradual
      - continuity
    trap: true
  - id: ai-adoption-044
    q: Several business teams repeatedly build similar AI capabilities. What should an AI center of
      excellence provide?
    a: Shared patterns, tools and reusable templates. Common capabilities reduce repeated effort and
      improve consistency.
    facts:
      - outputs
      - reuse
  - id: ai-adoption-045
    q: A proposed AI center of excellence contains only technical researchers. Which change better
      supports enterprise adoption?
    a: Add business and compliance expertise and other relevant specialists. The center must connect
      strategy, delivery and controls.
    facts:
      - coe
      - members
  - id: ai-adoption-046
    q: A business unit wants the AI center of excellence to define its problem and success criteria
      without its involvement. What arrangement fits better?
    a: Define them jointly with business unit leaders. The center contributes expertise while the
      business contributes its needs and outcomes.
    facts:
      - business
    trap: true
  - id: ai-adoption-047
    q: What two kinds of output can an AI center of excellence supply?
    a: Guidance and capabilities. Examples include shared practices, staff training, tools and reusable
      templates.
    facts:
      - outputs
  - id: ai-adoption-048
    q: An AI expansion is meeting adoption targets but disrupting ongoing service. Which requirement
      should leaders revisit?
    a: Business continuity and performance during scaling. Expansion must preserve ongoing business
      operations.
    facts:
      - continuity
      - gradual
  - id: ai-adoption-105
    q: All AI requests wait in the queue of the center of excellence, and teams start to build without it. What should change?
    a: The way it operates. Let teams deliver under shared standards while the center gives guidance, training and reusable parts.
    trap: true
    facts: [bottleneck, outputs]
  - id: ai-adoption-106
    q: Approved AI templates exist, but teams do not use them. What should the center of excellence do before writing more standards?
    a: Make them easy to find in one place, with clear documentation and help for the teams that use them.
    trap: true
    facts: [reuse, outputs]
  - id: ai-adoption-107
    q: What should an early AI project hand over to the teams that follow?
    a: Its measured results, the conditions behind them and the lessons learned.
    facts: [learnings]
diagrams:
  - id: adoption-staged-expansion
    title: Expand proven use with shared support
    width: 800
    height: 150
    nodes:
      - id: n0
        label: Bounded project
        x: 20
        y: 35
        w: 155
        h: 50
        tone: neutral
      - id: n1
        label: Shared patterns
        x: 215
        y: 35
        w: 155
        h: 50
        tone: neutral
      - id: n2
        label: Wider adoption
        x: 410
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
    steps:
      - Demonstrate value and capture reusable learning.
      - Expand gradually with controls and support.
    facts:
      - bounded
      - gradual
      - reuse
---
Scaling extends proven AI use while preserving ongoing business operations. An AI center of excellence, or CoE, coordinates expertise and shared capabilities so teams can adopt AI with consistent practices.

### How it works

1. Start with a bounded project that can show value and is typical of the work that will follow.
2. Capture useful patterns and learning for other teams.
3. Use the CoE to share guidance, skills and reusable capabilities. Business units remain involved in defining their problems and success criteria.
4. Expand gradually with support and controls. Check continuity and performance as use grows.

| Participant or asset | Contribution |
|---|---|
| Business unit | Its problem, context and success criteria |
| CoE specialists | Business, technical and compliance expertise |
| Shared platform and patterns | Reusable capabilities and consistent practices |
| Support and controls | Conditions for gradual expansion |

### Exam cues

- If the question says every team rebuilds similar AI tools, think shared capabilities, because reusable patterns reduce repeated work.
- If the question says every request waits for the CoE, think shared standards with delivery by the teams, because a CoE that builds everything becomes a queue.
- If the question says standards exist but nobody uses them, think documentation and support, because more rules do not make the first ones easier to use.
- If the question says a CoE decides success without the business, think joint definition, because the use must serve business needs.
- If the question says rollout disrupts ongoing operations, think staged expansion, because continuity matters throughout scaling.

### Remember

- Begin with value that can be demonstrated in a bounded project: small in size, typical in kind.
- The CoE enables business units through guidance and capabilities.
- Check support and controls before widening adoption.

> **Trap:** A center of excellence does not remove the need for business units to define their problems and success criteria.
