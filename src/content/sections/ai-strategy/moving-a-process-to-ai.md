---
title: Moving a live process to AI
level: foundational
order: 90
facts:
  - id: readiness
    text: AI readiness includes whether required data is accessible, reliable and relevant to the intended business task.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-readiness
  - id: transition
    text: When preparing to move a process to AI, or to switch AI platforms, weigh points such as continuity, cost, data readiness and effect on performance.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html
  - id: shadow
    text: Shadow testing copies live traffic to a candidate AI version while users continue to receive results from the existing version.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: compare
    text: A shadow trial can compare the candidate's response time, cost and answer quality with the live baseline.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: phased
    text: A canary rollout exposes a small user group to an AI change before increasing traffic when results remain acceptable.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: rollback
    text: During a canary rollout, critical performance deterioration should trigger a return to the previous stable version.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: fallback
    text: An AI gateway can route work to an alternative model provider to improve service resilience.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-architecting.html#preprod-architecting-gateway
  - id: release
    text: AI production release should depend on predefined, objective readiness criteria rather than deadline pressure.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-advancing.html
  - id: portability
    text: An AI gateway separates model access from application logic so that switching models requires fewer application changes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-architecting.html#preprod-architecting-monoliths
  - id: stale
    text: When data changes rapidly, processing it in batches can leave an AI assistant answering from old information.
    source: https://aws.amazon.com/blogs/big-data/exploring-real-time-streaming-for-generative-ai-applications/
  - id: data-fallback
    text: An AI workflow should verify that needed outside data is present and define what to do when it is missing.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genrel03-bp01.html
  - id: toggle
    text: A capability toggle lets operators switch off one AI function quickly while the rest of the system continues with a tested fallback.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentrel06-bp05.html
  - id: dependents
    text: Before an AI system is retired, its owner should identify the workflows that depend on it and give them suitable notice.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon03-bp01.html
cards:
  - id: ai-strategy-049
    q: A business wants to evaluate a replacement AI platform using live work without exposing customers to its answers. Which transition approach fits?
    a: Shadow testing. Copy live work to the candidate while the existing platform continues to serve customers.
    facts: [shadow]
  - id: ai-strategy-050
    q: A candidate AI platform answers faster but gives worse results and costs more. Should response time alone justify the switch?
    a: No. Compare quality and cost as well. A transition affects several business requirements.
    trap: true
    facts: [transition, compare]
  - id: ai-strategy-051
    q: An AI change works in testing, but the business wants to limit exposure during rollout. Which release approach fits?
    a: A canary rollout. Begin with a small group and expand only while results remain acceptable.
    facts: [phased]
  - id: ai-strategy-055
    q: A business expects to change AI model providers and wants to reduce application rework. What should it assess in the transition design?
    a: A shared model access layer. An AI gateway separates provider access from the application's business logic.
    facts: [portability]
  - id: ai-strategy-111
    q: An AI assistant tells customers whether seats are available, and the seat data arrives late. What should it do when the data is missing or old?
    a: "Follow a defined fallback, such as saying that availability cannot be confirmed or sending the customer to staff.\nOld data must not be presented as current."
    trap: true
    facts: [stale, data-fallback]
  - id: ai-strategy-112
    q: A manual process is replaced by AI next month. What gives the business a safe way back?
    a: "A switch that turns the AI function off and hands the work to a tested fallback, such as the manual process.\nAgree in advance which measure triggers the return."
    facts: [toggle, rollback]
  - id: ai-strategy-113
    q: Four departments use the output of one shared AI service. Its owner wants to replace the model tonight because tests look better. What is missing?
    a: "A check with every dependent department. The new output may use another format or other categories.\nIdentify them, test with their owners and agree a date."
    trap: true
    facts: [dependents]
diagrams:
  - id: controlled-ai-transition
    title: Compare before expanding a live AI change
    width: 800
    height: 260
    nodes:
      - { id: current, label: Live process, x: 30, y: 35, w: 180, h: 56, tone: neutral }
      - { id: shadow, label: Shadow trial, x: 300, y: 35, w: 180, h: 56, tone: mgmt }
      - { id: limited, label: Limited rollout, x: 570, y: 35, w: 180, h: 56, tone: user }
      - { id: stable, label: Stable version, x: 300, y: 175, w: 180, h: 56, tone: neutral }
    edges:
      - { from: current, to: shadow, step: 1 }
      - { from: shadow, to: limited, step: 2 }
      - { from: limited, to: stable, step: 3, dashed: true }
    steps:
      - Copy live work to a candidate while existing results still serve users.
      - After comparison and readiness review, expose a small group and monitor results.
      - If a critical measure deteriorates, return to the stable version.
    facts: [shadow, compare, phased, rollback, release]
---
Moving a live process to AI changes how the business delivers its work. A platform change also needs a controlled transition. Business continuity means keeping that work available during disruption.

### How it works

1. Check data readiness and define release criteria before moving live work. List the workflows that depend on the current process.
2. Compare the proposed solution with the existing process on quality, cost and response time.
3. Use a shadow trial for parallel comparison without changing the answers users receive.
4. Use a limited rollout to expose a small group before expansion.
5. Prepare rollback, meaning a return to the stable version, and fallback, meaning an alternative route during interruption. Decide what happens when needed data is missing or old.
6. Keep the previous process available for a set period, with one switch that turns the AI off. Retire it after the new process is proven.

| Approach | What users receive | Decision it supports |
|---|---|---|
| Shadow trial | Existing results | Compare a candidate under real conditions |
| Canary rollout | Candidate results for a small group | Expand only while measures remain acceptable |
| Rollback | Previous stable version | Contain a failing change |

An AI gateway is a shared access point that can direct work to different model providers. It supports portability, meaning the ability to change providers with less application rework. Switching providers still needs the same data, cost and performance review.

### Exam cues

- If the question says live comparison without customer exposure, think shadow trial, because users still receive existing results.
- If the question says gradual exposure with a return path, think canary rollout, because it limits the reach of a failure.
- If the question says answers depend on fast-changing data, think freshness check and fallback, because an old answer can look correct.
- If the question says a shared model will change, think dependent workflows, because a different output format can break them.
- If the question says deadline reached but data unreliable, think readiness criteria, because the date does not establish safe operation.

### Remember

- Compare cost and answer quality alongside speed.
- Keep a stable return path available during rollout.
- Know who depends on the service before changing or retiring it.

> **Trap:** A successful demonstration is insufficient reason to replace a live process. Require evidence under realistic conditions and a plan for deterioration.
