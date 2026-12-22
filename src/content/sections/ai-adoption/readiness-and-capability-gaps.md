---
title: Readiness and capability gaps
level: foundational
order: 10
facts:
  - id: dimensions
    text: AI adoption readiness spans business, people, governance, platform, security and operations.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/overview-aspects.html
  - id: alignment
    text: The Envision stage connects candidate AI uses to specific business goals.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: culture
    text: Envision includes assessing organizational culture and readiness for change.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: skills
    text: Envision includes identifying staff skill gaps and the investment needed to address them.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: data
    text: Envision assesses existing data sources and their quality to judge whether the proposed AI use
      is feasible.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: priorities
    text: The maturity framework helps organizations identify capability gaps and prioritize investment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/overview-aspects.html
  - id: planning
    text: Progression plans combine business goals with data strategy, staff development, tools and
      governance.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/overview-aspects.html
  - id: risk
    text: Preliminary governance before experimentation covers compliance, risk and ethical use.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: independent
    text: An organization can be at one maturity level in one aspect of AI adoption and at a different level in another.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/overview-levels.html
  - id: data-first
    text: A strong data strategy is a prerequisite for generative AI success.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/introduction.html
cards:
  - id: ai-adoption-001
    q: An organization has capable AI engineers, but leaders disagree about the business problem. What
      should the adoption lead resolve first?
    a: Agree on the business goal. Technical skills cannot establish which outcome the investment should
      serve.
    facts:
      - alignment
      - priorities
    trap: true
  - id: ai-adoption-002
    q: An AI document assistant is proposed, but nobody has assessed the source documents. Which
      readiness gap should the team examine before funding a pilot?
    a: Data availability and quality. The team needs evidence that the intended use is feasible.
    facts:
      - data
  - id: ai-adoption-003
    q: Employees avoid a proposed AI workflow although the technology is available. Which readiness
      assessment is most relevant?
    a: Cultural readiness and readiness for change. Available technology alone does not establish
      willingness to adopt it.
    facts:
      - culture
      - dimensions
  - id: ai-adoption-004
    q: A team can fund either more AI tools or training for the staff who must run its first experiment.
      A skills assessment identifies missing expertise as the blocker. Which investment fits?
    a: Fund the required skills first. Investment should address the gap that prevents progress toward
      the goal.
    facts:
      - skills
      - priorities
      - planning
    trap: true
  - id: ai-adoption-005
    q: What does an AI capability gap assessment compare across the organization?
    a: The abilities needed for the business goal with current abilities across people, technology,
      governance and operations.
    facts:
      - dimensions
      - priorities
      - planning
  - id: ai-adoption-006
    q: A manager wants to postpone all AI governance until a pilot succeeds. What should the adoption
      plan include before experimentation?
    a: Preliminary rules for compliance, risk and ethical use. These guide the experiment from its
      start.
    facts:
      - risk
    trap: true
  - id: ai-adoption-083
    q: A readiness survey scores technology high and data very low, and the summary reports a good average. What is wrong with the summary?
    a: The average hides the gap that blocks progress. Report each area separately, because strength in one does not raise another.
    trap: true
    facts: [independent, priorities]
  - id: ai-adoption-084
    q: How should an AI readiness assessment describe a gap so that leaders can act on it?
    a: Name the missing item, such as "the customer data has no owner". A single overall score does not say what to fund.
    facts: [priorities, dimensions]
  - id: ai-adoption-085
    q: An organization lacks reliable data and also wants a more advanced AI platform. Which gap should it close first?
    a: The data gap. Everything built on the platform depends on the data.
    facts: [data-first, priorities]
---
Readiness is the ability to pursue an AI goal with the people, data and controls available. A capability gap is a missing ability needed for that goal. Assess the whole organization before choosing what to fund.

### How it works

1. Agree on the business outcome with the leaders involved.
2. Assess the capabilities that outcome needs. Include data quality, cultural readiness and the technical foundation.
3. Record gaps in people, processes, technology and governance. Governance means the rules and responsibilities that control use and risk.
4. Prioritize investment against the goal. If staff cannot run the experiment, address that skills gap before adding tools.
5. Name each gap concretely. Do not average the areas into one score.

| Area | Readiness question | Example of a gap |
|---|---|---|
| Business and leadership | Are candidate uses tied to an agreed goal? | No leader owns the outcome |
| People and culture | Do staff have the skills and readiness to change? | No trained staff or champions |
| Data and platform | Are suitable data and supporting tools available? | Data without an owner, no integration |
| Governance and security | Are risk, compliance and protection needs understood? | No AI policy or named accountability |
| Operations | Have monitoring and support needs been considered? | No release procedure or feedback process |

### Exam cues

- If the question says leaders disagree on the purpose, think business alignment, because the goal guides investment.
- If the question says many tools but missing staff skills, think targeted development, because more tools leave the blocking gap open.
- If the question says a good average score with one weak area, think of the weak area, because it blocks the next step.
- If the question says a readiness review covers only technology, think a broader assessment, because adoption also depends on people and controls.

### Remember

- Readiness covers six adoption pillars.
- Set priorities from business goals and the gaps that prevent progress.
- Preliminary governance belongs before experimentation, even for a small first project.
- The weakest necessary area sets the limit, not the average.

> **Trap:** A strong technical team does not establish readiness across culture, data and governance.
