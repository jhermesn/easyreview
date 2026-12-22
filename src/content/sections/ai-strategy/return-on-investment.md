---
title: Return on AI investment
level: foundational
order: 60
facts:
  - id: formula
    text: Return on investment is the value gained minus the cost incurred, divided by that cost.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-for-business/
  - id: value
    text: AI value assessments can include time saved, reduced costs, increased revenue and improved productivity.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html
  - id: direct
    text: AI ownership costs include the services or computing resources that run the AI.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/calculating-the-roi-of-ai/
  - id: related
    text: AI ownership costs also include supporting data storage, data movement and monitoring.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/calculating-the-roi-of-ai/
  - id: people
    text: AI financial planning needs to include staff training, process changes and adoption work.
    source: https://aws.amazon.com/blogs/machine-learning/beyond-pilots-a-proven-framework-for-scaling-ai-to-production/
  - id: oversight
    text: AI value dashboards should account for human review and maintenance costs alongside infrastructure spending.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost06-bp02.html#implementation-steps
  - id: outcome
    text: Cost per successful outcome provides an input to ROI assessment but does not establish the value of that outcome.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/calculating-the-roi-of-ai/
  - id: ongoing
    text: AI returns need continued measurement because operating costs and delivered value change over time.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-value.html#prod-value-success
  - id: realization
    text: Released work capacity becomes economic value through lower spending or redeployment to a defined, measurable result.
    source: https://aws.amazon.com/blogs/machine-learning/beyond-hours-saved-building-the-business-case-for-agentic-automation/
  - id: break-even
    text: A pilot breaks even after a number of months equal to its total cost divided by its monthly benefit.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-for-business/
  - id: timing
    text: A multiyear AI case records setup cost in the year it is spent and lets benefits rise as adoption grows.
    source: https://aws.amazon.com/blogs/machine-learning/beyond-hours-saved-building-the-business-case-for-agentic-automation/
  - id: recurring
    text: An AI cost model covers the first build and also the staff, infrastructure and monitoring needed in production.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost01-bp01.html
  - id: parallel-run
    text: A migration case includes the cost of running old and new systems together until the old one is decommissioned.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/detailed-business-case.html
  - id: intangible-view
    text: An AI return dashboard can show satisfaction gains and hours saved next to the cost of each interaction.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-value.html#prod-value-success
cards:
  - id: ai-strategy-031
    q: An AI initiative delivers $150,000 in value and costs $100,000 over the same period. What is its ROI?
    a: 50%. Subtract cost from value, then divide the $50,000 gain by the $100,000 cost.
    facts: [formula]
  - id: ai-strategy-032
    q: An AI business case includes only the model service bill. What should a finance reviewer add?
    a: Supporting data, people, process change, maintenance and human review costs. The service bill is only part of ownership cost.
    facts: [direct, related, people, oversight]
  - id: ai-strategy-033
    q: An AI assistant saves staff time, but spending and useful output remain unchanged. Can the business book all released hours as cash savings?
    a: No. Show reduced spending or a measurable use of the released capacity. Time released alone does not establish economic value.
    trap: true
    facts: [realization]
  - id: ai-strategy-034
    q: A team lowers AI cost per completed case. Is that number alone enough to calculate ROI?
    a: No. Establish what each outcome is worth as well. Cost per outcome measures cost, not the return it creates.
    trap: true
    facts: [outcome, formula]
  - id: ai-strategy-035
    q: An AI application had positive ROI at launch, but adoption and usage costs have changed. What should its sponsor do?
    a: Reassess ROI using current costs and value. Returns need continued measurement.
    facts: [ongoing]
  - id: ai-strategy-036
    q: A business redeploys AI-released staff capacity to measurable new work. Should it also count the same hours as eliminated payroll cost?
    a: No. Count the realized benefit once. Redeployed capacity and reduced spending are different ways to realize that time's value.
    trap: true
    facts: [realization]
  - id: ai-strategy-089
    q: An AI pilot costs $30,000 in total and produces $10,000 of benefit each month. When does it break even?
    a: "After three months. Divide the total cost by the monthly benefit.\nThe result is only as reliable as those two estimates."
    facts: [break-even]
  - id: ai-strategy-090
    q: A company replaces an old platform with an AI service. Both must run for four months. When may the business case count the old platform's cost as a saving?
    a: Only after the old platform is switched off. Until then the case carries the cost of both.
    trap: true
    facts: [parallel-run]
  - id: ai-strategy-091
    q: A two-year AI case counts benefits for 24 months, but adds the monthly service fee only once. How should it be corrected?
    a: "Count the service fee in every month and the setup cost once.\nBenefits and costs must cover the same period."
    trap: true
    facts: [timing, recurring]
  - id: ai-strategy-092
    q: Only half of the planned cases use a new AI tool. How should its ROI be updated?
    a: "Count the benefit only for cases that used the AI, and keep the setup cost in full.\nBenefits rise as adoption grows; the money spent on setup does not shrink."
    trap: true
    facts: [timing, ongoing]
---
Return on investment (ROI) compares the economic value of an AI initiative with its cost. Use the same period for both: **ROI = (value - cost) / cost**. A result of 0.5 means 50%.

### How it works

1. Identify the value created through revenue, cost reductions or productive use of saved time.
2. Estimate the full cost of ownership, meaning the costs of delivering and maintaining the solution. Separate one-time costs, such as setup and migration, from recurring costs, such as usage, monitoring and support.
3. Connect spending to successful business outcomes, then assess what those outcomes are worth.
4. Calculate the payback period, meaning the time until benefits cover the cost.
5. Revisit returns as adoption, usage and operating costs change. Count benefits only for work that really uses the AI.

| Cost group | Include |
|---|---|
| Running AI | Inference, meaning using a model to produce an answer |
| Supporting data | Storage, movement and monitoring |
| People and change | Training, process adaptation and adoption work |
| Continued oversight | Human review, maintenance, retraining and an owner for alerts |
| Transition | Old and new systems running together until the old one ends |

Use the baseline and attribution practices from the KPI section. Record how released time will produce a measurable benefit. Include an intangible benefit in ROI when its money value can be defended, and report it beside ROI when it cannot.

### Exam cues

- If the question says only model charges were counted, think full ownership cost, because supporting work also costs money.
- If the question says hours saved equal cash saved, think value realization, because capacity must reduce spending or support measurable work.
- If the question says payback period, think time to recover the cost, because it answers when, while ROI answers how much.
- If the question says migration savings, think the overlap, because the old cost continues until the old system is switched off.
- If the question says positive ROI at launch, think continued review, because both costs and benefits can change.

### Remember

- ROI needs both cost and value.
- Cost per outcome alone is not ROI.
- One-time costs count once. Recurring costs count in every period.

> **Trap:** Do not count the same released hours as both eliminated payroll and extra productive capacity. State how the benefit is actually realized.
