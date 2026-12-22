---
title: Funding AI and charging teams for its use
level: foundational
order: 75
facts:
  - id: foundation
    text: The first AI foundation, such as platform setup, data preparation and early pilots, is mostly a fixed cost to manage as an early investment in learning.
    source: https://aws.amazon.com/blogs/enterprise-strategy/you-can-manage-forecast-and-evaluate-ai-costs/
  - id: central-or-usage
    text: A shared platform team can receive central funding or recover its cost by charging teams for their usage.
    source: https://aws.amazon.com/blogs/mt/delivering-business-value-with-cloud-platform-teams/
  - id: showback
    text: Showback makes teams aware of the costs they cause, even when another budget pays for them.
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/building-a-cost-allocation-strategy.html
  - id: chargeback
    text: Chargeback recovers the cost of consumed resources from the teams that are responsible for paying it.
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/building-a-cost-allocation-strategy.html
  - id: growth
    text: One AWS customer moved from showback to chargeback as its cloud use grew, which made business units more accountable.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/automating-multi-cloud-cost-management-at-scale-a2as-finops-platform-powered-by-aws/
  - id: behavior
    text: Seeing their costs leads some teams to optimize, while paying from their own budget gives every team a reason to do so.
    source: https://aws.amazon.com/blogs/alps/how-hexagon-built-its-own-ai-powered-finops-tool-with-aws/
  - id: business-owner
    text: AI cost belongs in the results of the business unit whose leader can change the workflow and answers for its value.
    source: https://aws.amazon.com/executive-insights/cfo/
  - id: by-usage
    text: A shared cost can be split equally or according to each unit's share of use; the second method depends on measured usage data.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/gs-chargeback-shared-services-an-aws-transit-gateway-example/
  - id: unowned
    text: Cost awareness grows when users answer for their own usage, which starts with making costs visible inside the company.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/trending-topics-from-the-reinvent-cfm-kiosk/
  - id: bedrock-profiles
    text: An Amazon Bedrock application inference profile carries cost allocation tags that show model cost by application or team in AWS Cost Explorer.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-application-inference-profiles.html
cards:
  - id: ai-strategy-099
    q: A company wants many teams to try small AI experiments, and later to control the cost of the ones that succeed. How should it fund the two phases?
    a: "Pay for early experiments from a central budget. When an initiative scales, charge the team that benefits, based on usage.\nThis keeps the first step easy and later spending accountable."
    facts: [foundation, central-or-usage, growth]
  - id: ai-strategy-100
    q: A company charges every team the full cost of its first AI experiment. Few teams volunteer. What should change?
    a: "Fund early experiments centrally. At this stage the goal is learning, and the shared foundation is mostly a fixed cost.\nStart charging teams when their use grows."
    trap: true
    facts: [foundation, central-or-usage]
  - id: ai-strategy-101
    q: What is the difference between showback and chargeback?
    a: "Showback only reports the cost to each team. Chargeback puts the cost in the team's own budget.\nMany businesses begin with visibility and charge later."
    facts: [showback, chargeback]
  - id: ai-strategy-102
    q: Several departments share one AI service, and finance divides its bill equally. One department makes most of the requests. What is a fairer method?
    a: "Allocate the bill by measured usage.\nAn equal split hides the heavy user and charges others for work they did not request."
    trap: true
    facts: [by-usage]
  - id: ai-strategy-103
    q: An AI tool used in production by the sales team is still paid for by the IT department, and nobody questions its growing cost. Who should own the cost?
    a: The sales business unit. Its leader can change how the tool is used and answers for the result.
    trap: true
    facts: [business-owner, unowned]
  - id: ai-strategy-104
    q: Three applications call the same Amazon Bedrock model. Finance needs the model cost of each one. Which Bedrock feature helps?
    a: Application inference profiles with cost allocation tags. Give each application its own profile, then view the costs in AWS Cost Explorer.
    facts: [bedrock-profiles]
---
Someone must pay for AI, and that choice changes how people behave. Central funding makes it easy to experiment. Charging the team that benefits makes it watch the cost. A phased approach uses each one at the right time.

### How it works

1. **Experiment.** Pay for the platform and small trials from a central budget. Limit the amount and connect it to what the business wants to learn.
2. **Make costs visible.** Label usage by application and team. Send each team a showback report.
3. **Scale.** When an initiative proves its value and moves to regular use, charge its cost to the team that benefits, based on usage.
4. **Review.** The team compares its AI cost with the KPI it wanted to improve. Finance keeps the rules simple and clear.

| Phase | Who pays | Main purpose |
|---|---|---|
| Early experiments | Central budget | Learning at low risk |
| Growing use | Central budget, with showback to each team | Awareness of cost |
| Proven use at scale | The team that benefits, by usage | Accountability for cost and value |

### Exam cues

- If the question says encourage teams to experiment, think central funding, because an early charge discourages trials.
- If the question says a proven service with growing cost, think chargeback by usage, because the team that benefits can control it.
- If the question says show costs without billing, think showback, because it only reports.
- If the question says split equally or by headcount, think measured usage, because consumption can differ widely between teams.
- If the question says cost by application for one Amazon Bedrock model, think application inference profiles, because their tags identify each application.

### Remember

- Fund experiments centrally. Charge teams when the work scales.
- Showback informs. Chargeback assigns the cost.
- A cost without an owner tends to grow.

> **Trap:** A central budget is useful for early trials. If it still pays when use is large, the teams that create the cost have little reason to control it.
