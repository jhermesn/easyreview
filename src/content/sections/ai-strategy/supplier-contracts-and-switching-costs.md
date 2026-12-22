---
title: Supplier contracts and switching costs
level: foundational
order: 35
facts:
  - id: contract-safeguards
    text: A supplier contract should cover data return, audit rights, notice of material changes and how the relationship ends.
    source: https://docs.aws.amazon.com/wellarchitected/latest/digital-sovereignty-lens/dsrel02.html
  - id: continuous-review
    text: Supplier risk needs continuous monitoring, because a review only at contract renewal can come too late.
    source: https://docs.aws.amazon.com/wellarchitected/latest/digital-sovereignty-lens/dsrel02.html
  - id: tested-exit
    text: A critical supplier needs an exit plan whose data extraction and continuity steps have been tested.
    source: https://docs.aws.amazon.com/wellarchitected/latest/digital-sovereignty-lens/dsrel02.html
  - id: export
    text: A tool that lets the customer export its data and prompts lowers dependence on one vendor.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-for-business/
  - id: responsibility
    text: Customers and their end users remain responsible for decisions and actions based on AWS AI services, and customers for legal compliance.
    source: https://aws.amazon.com/ai/responsible-ai/policy/
  - id: safeguards
    text: A customer that uses AWS AI services for consequential decisions must assess the risks and add human oversight and testing.
    source: https://aws.amazon.com/ai/responsible-ai/policy/
  - id: switching
    text: "Committing to a vendor or platform creates switching costs if the choice changes later, and they can be large or small."
    source: https://aws.amazon.com/blogs/enterprise-strategy/switching-costs-and-lock-in/
  - id: back-out-plan
    text: A reversibility plan lists the main costs of leaving a vendor and the steps that keep them under control.
    source: https://aws.amazon.com/blogs/enterprise-strategy/switching-costs-and-lock-in/
  - id: prompts
    text: Prompts written for one model may need testing and rework before they perform well on another model.
    source: https://aws.amazon.com/blogs/machine-learning/migrate-your-prompts-to-new-models-and-optimize-them-on-amazon-bedrock/
  - id: knowledge
    text: A partner contract can require knowledge transfer to the customer in addition to delivery results.
    source: https://aws.amazon.com/blogs/enterprise-strategy/5-things-you-can-do-to-take-your-teams-to-the-cloud/
  - id: flexible-terms
    text: While AI demand is uncertain, consumption-based pricing is safer than a long contract for a fixed quantity.
    source: https://aws.amazon.com/blogs/enterprise-strategy/you-can-manage-forecast-and-evaluate-ai-costs/
  - id: data-first
    text: Generative AI output is limited by the quality of the data behind it.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-readiness
cards:
  - id: ai-strategy-066
    q: A bank is about to sign with an AI supplier. It wants audit evidence and early notice when the service changes. When should these be agreed?
    a: "Before signing, as contract terms and acceptance criteria.\nAfter signature the buyer has little power to add them."
    facts: [contract-safeguards]
  - id: ai-strategy-067
    q: A company buys a finished AI product and assumes the vendor now carries its policy and legal duties. Is that right?
    a: "No. The buyer keeps its own duties.\nTurn each internal policy into a requirement that can be tested before approval."
    trap: true
    facts: [responsibility, safeguards]
  - id: ai-strategy-068
    q: Two AI suppliers offer similar results. One keeps all prompts and settings in a format that cannot be exported. How should this affect the choice?
    a: Count it as an exit cost. Prefer the supplier that lets the business take its data and prompts away.
    facts: [export, switching]
  - id: ai-strategy-069
    q: A rival AI platform costs less per user. Which costs should be added before comparing it with the current one?
    a: "Moving data, rebuilding integrations, training staff, and testing or rewriting prompts.\nThe saving can be smaller than the cost of the move."
    trap: true
    facts: [switching, prompts]
  - id: ai-strategy-070
    q: An AI assistant gives poor answers because its source documents are out of date. A manager asks to change platform. What should happen first?
    a: "Fix the documents. Find the cause before paying for a move.\nA new platform would answer from the same poor data."
    trap: true
    facts: [data-first]
  - id: ai-strategy-071
    q: A partner runs an AI service that internal staff will take over next year. What should the contract require?
    a: Knowledge transfer alongside the delivery results. Before the handover, test that staff can keep the service running.
    facts: [knowledge, tested-exit]
---
A supplier contract decides what a business can do when an AI service changes or ends. Switching costs are the time, money and lost function that come with moving to another supplier. Checking both before signing keeps the choice open later.

### How it works

1. List internal policies and legal duties. Turn each one into an acceptance requirement, meaning a check the product must pass before use.
2. Write the main safeguards into the contract: data return, audit rights, notice of material changes and exit terms.
3. Confirm that data and prompts can be exported, and who owns what is created during the contract.
4. Keep the commitment flexible while demand is uncertain.
5. Watch supplier risk during the whole contract, and test the exit plan for critical suppliers.
6. Before a switch, find out whether the platform is the real cause of the problem. Then compare the full cost of moving with the benefit.

| Cause of poor results | Better first step |
|---|---|
| Outdated or missing data | Repair the data |
| Model does not suit the task | Evaluate another model |
| Platform lacks a required function | Compare platforms, including switching costs |
| Use case has little value | Stop or change the use case |

### Exam cues

- If the question says evidence or change notices are needed, think contract terms before signing, because a promise outside the contract is hard to enforce.
- If the question says bought from a vendor, think the buyer still answers for its use, because responsibility does not move with the purchase.
- If the question says a cheaper platform, think switching costs, because data, integrations, staff and prompts must move too.
- If the question says results are poor and a platform change is proposed, think diagnosis first, because the data or the use case may be the cause.
- If the question says work returns from a partner to internal staff, think knowledge transfer, because continuity depends on what the staff know.

### Remember

- Agree data return and exit terms before the contract starts.
- An exit plan is useful only when it has been tested.
- Prompts may need rework on a new model.

> **Trap:** The lowest license price is not the lowest cost. Add integration, migration, training and prompt testing before comparing.

> **Trap:** Moving a weak initiative to another platform changes the bill. It does not repair poor data or create business value.
