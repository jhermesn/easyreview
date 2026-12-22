---
title: Generative AI maturity levels
level: foundational
order: 20
facts:
  - id: envision
    text: Envision builds awareness and identifies AI opportunities connected to business goals.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: experiment
    text: Experiment uses bounded pilots and proofs of concept to test business value and develop skills.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-2.html
  - id: launch
    text: Launch puts a small set of proven AI solutions into production with governance, monitoring and
      support.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: scale
    text: Scale enables adoption across departments through reusable components, common patterns and
      self-service capabilities.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-4.html
  - id: first-transition
    text: Moving beyond Envision involves cross-functional teams, prioritized use cases, pilot resources
      and success criteria.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: second-transition
    text: Moving beyond Experiment requires production infrastructure, governance, monitoring and
      operational support.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-2.html
  - id: third-transition
    text: Moving beyond Launch includes finding reusable patterns and preparing shared platforms and
      support for broader adoption.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: investment
    text: The maturity model uses focus areas at each level to guide activity and investment priorities.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/overview-aspects.html
  - id: same-pillars
    text: "Every maturity level is evaluated across the same pillars: business, people, governance, platform, security and operations."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/overview-aspects.html
  - id: mixed-levels
    text: Many organizations show characteristics of several maturity levels at once across their teams and use cases.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/overview-levels.html
cards:
  - id: ai-adoption-007
    q: An organization has AI awareness workshops and candidate use cases, but no active pilots. Which
      generative AI maturity level best fits?
    a: Envision. It is building understanding and selecting opportunities before structured experiments.
    facts:
      - envision
      - experiment
  - id: ai-adoption-008
    q: A company runs controlled AI pilots with defined success measures but has no supported live
      services. Which maturity level best fits?
    a: Experiment. Pilots test value and capability; Launch requires supported production use.
    facts:
      - experiment
      - launch
  - id: ai-adoption-009
    q: A company has two supported AI services with proven outcomes. Each new department still builds
      everything itself. Is it at Scale?
    a: Launch is the better fit. Scale adds reuse and shared capabilities across departments.
    facts:
      - launch
      - scale
    trap: true
  - id: ai-adoption-010
    q: Leaders want enterprise-wide AI deployment after awareness workshops alone. What is the next
      maturity investment?
    a: Fund prioritized, bounded experiments with teams and success criteria. Envision must develop
      evidence before production expansion.
    facts:
      - first-transition
      - investment
    trap: true
  - id: ai-adoption-011
    q: An AI pilot meets its value target. What capability investment supports the move from Experiment
      to Launch?
    a: Production governance, infrastructure, monitoring and support. Pilot success must become a
      reliably operated service.
    facts:
      - second-transition
  - id: ai-adoption-012
    q: A business wants faster adoption beyond its first production AI applications. Which investment
      supports the move from Launch to Scale?
    a: Reusable patterns and a shared platform with support for wider use. These reduce repeated work
      across departments.
    facts:
      - third-transition
      - scale
  - id: ai-adoption-086
    q: One business unit runs supported AI services while another is still collecting ideas. Should the company give itself one maturity rating?
    a: No. Assess each unit on the same pillars and plan for its own gaps. One rating would misdescribe both.
    trap: true
    facts: [mixed-levels, same-pillars]
  - id: ai-adoption-087
    q: Project teams describe their AI progress in different ways, so leaders cannot compare them. What should be agreed first?
    a: One set of stages with the evidence each stage requires. Then assess every project again against it.
    facts: [same-pillars, envision, experiment, launch]
diagrams:
  - id: adoption-maturity
    title: Capabilities develop through four levels
    width: 800
    height: 150
    nodes:
      - id: n0
        label: Envision
        x: 20
        y: 35
        w: 155
        h: 50
        tone: neutral
      - id: n1
        label: Experiment
        x: 215
        y: 35
        w: 155
        h: 50
        tone: neutral
      - id: n2
        label: Launch
        x: 410
        y: 35
        w: 155
        h: 50
        tone: neutral
      - id: n3
        label: Scale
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
      - Resource bounded pilots with success criteria.
      - Add production controls and operational support.
      - Create shared capabilities for wider adoption.
    facts:
      - first-transition
      - second-transition
      - third-transition
---
The generative AI maturity model describes what an organization can sustain at each stage. A proof of concept is a small test of whether an idea can work. Production means a live service used in ongoing business work.

### How it works

1. At Envision, connect AI opportunities to goals and prepare teams, resources and success criteria.
2. At Experiment, test bounded ideas and use the evidence to decide which deserve production investment.
3. At Launch, operate selected services with governance, monitoring and support.
4. At Scale, spread proven capabilities through shared platforms and reusable patterns.

| Level | Evidence of maturity | Investment that fits |
|---|---|---|
| Envision | Awareness and candidate uses | Skills, initial governance and pilot preparation |
| Experiment | Structured pilots testing value | Production foundations for proven ideas |
| Launch | Supported live services producing value | Reuse, shared access and broader support |
| Scale | Adoption across departments | Common capabilities and automated governance |

Self-service means teams can use approved resources without asking a central team to build each solution for them.

### Exam cues

- If the question says awareness without pilots, think Envision, because practical validation has yet to begin.
- If the question says a few supported production applications, think Launch, because Scale requires broader reusable capabilities.
- If the question says business units differ, think separate assessments on the same pillars, because one rating hides their different gaps.
- If the question says every department repeats the same work, think shared patterns, because reuse supports the next expansion.

### Remember

- Envision, Experiment, Launch, Scale.
- Match investment to current capabilities and the next transition.
- Count evidence, not applications, when judging maturity.
- Production use and enterprise-wide reuse are different maturity signals.

> **Trap:** A successful demonstration does not establish Launch maturity. Monitoring, governance and support must exist for live use.
