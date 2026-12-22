---
title: Choosing AI use cases
level: foundational
order: 10
facts:
  - id: problem
    text: A useful problem statement identifies who faces the problem and the benefit they would receive from solving it.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp01.html#implementation-considerations
  - id: frequency
    text: Problem discovery should gather evidence about how often the problem occurs and its impact.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp01.html#implementation-considerations
  - id: boundaries
    text: A problem's scope should specify limits such as geography and user groups.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp01.html#implementation-considerations
  - id: inputs
    text: The available input information must be sufficient to support the output the AI is expected to produce.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc03-bp01.html#implementation-considerations-4
  - id: capability
    text: Choosing an AI approach depends on the task, the available data and the result the business needs.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc03-bp03.html
  - id: support
    text: Summarizing support emails can help customer operations teams reduce the time spent handling cases.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-value
  - id: sales
    text: Drafting outreach can support a sales team's goal of producing more qualified leads.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-value
  - id: marketing
    text: AWS uses lower cost per marketing article as an example business goal for AI content creation.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-value
  - id: research
    text: Finding information across documents can support product research and can be reused for other business functions.
    source: https://aws.amazon.com/blogs/enterprise-strategy/navigating-the-generative-ai-landscape-a-strategic-blueprint-for-ceos-and-cios/
  - id: development
    text: AI-assisted software development can be assessed by how much sooner an idea reaches users as a released product change.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-accelerate-software-dev-lifecycle-gen-ai/measuring-success.html#measuring-success-deployment-velocity
  - id: data-fit
    text: Structured records rarely capture opinion or context, which businesses usually find in unstructured data such as reviews and surveys.
    source: https://aws.amazon.com/what-is/structured-data/
  - id: statement
    text: A generative AI proposal should trace a line from the business objective to a measurable goal, the chosen approach and its measures.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-value
  - id: order
    text: A team should set its success criteria first and then assess whether the organization can reach that target.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/business-goal-identification.html
  - id: repetitive
    text: Routine, repetitive and time-consuming tasks are good candidates for machine learning.
    source: https://aws.amazon.com/what-is/machine-learning/
cards:
  - id: ai-strategy-001
    q: A customer operations manager proposes buying an AI assistant before identifying a service problem. What should the team define first?
    a: The user problem and intended benefit. A purchase needs a specific outcome to justify it.
    trap: true
    facts: [problem]
  - id: ai-strategy-002
    q: A sales team wants better qualified leads. How should it describe an AI outreach pilot's purpose?
    a: Connect outreach drafting to qualified leads. Producing more drafts alone does not establish the desired sales result.
    facts: [sales, capability]
  - id: ai-strategy-003
    q: A product research team spends hours finding information across internal reports. Which AI use case fits that business problem?
    a: Help researchers find relevant information across the reports. The capability addresses time spent locating research material.
    facts: [research]
  - id: ai-strategy-004
    q: A software team wants AI to speed delivery. Which outcome should its use case name before choosing a tool?
    a: Shorter time from an idea to a released change. This connects the proposed assistance to delivery value.
    facts: [development]
  - id: ai-strategy-005
    q: An AI proposal promises accurate recommendations but supplies none of the information needed to make them. What should a business reviewer challenge?
    a: Whether the inputs can support the expected result. A clear output request cannot supply missing evidence.
    trap: true
    facts: [inputs]
  - id: ai-strategy-006
    q: What makes an AI business problem specific enough to evaluate with its intended users?
    a: A named user, benefit, frequency, impact and scope. These make the proposal concrete enough to review.
    facts: [problem, frequency, boundaries]
  - id: ai-strategy-060
    q: A gym holds a large log of member check-ins and wants to know why members are unhappy. Is the volume of data enough?
    a: "No. Check-ins show when people came, not how they feel.\nReviews and surveys hold that opinion. More of the wrong data does not help."
    trap: true
    facts: [data-fit, inputs]
  - id: ai-strategy-061
    q: A department received an AI budget and now looks for a project to spend it on. What order of decisions should it follow instead?
    a: "Set the target result first, then check whether data, skills and time can reach it, then size the budget.\nStarting from the money leads to easy work without a business purpose."
    trap: true
    facts: [order]
  - id: ai-strategy-062
    q: A proposal reads "use AI to improve invoicing". What must it add to be complete?
    a: "What the AI will do, how the work changes, and which measure moves and by how much.\nThis links the business goal to the approach and its measures."
    facts: [statement]
---
A use case describes a particular job that AI could help someone do. Begin with the business problem, then choose a capability that could produce the intended result.

### How it works

1. Identify the user and the problem. Gather evidence about its frequency and impact.
2. Set boundaries, including which users and locations are included.
3. Set the result that would count as success, for example a percentage or a time saved.
4. Describe the information available and the output required. Check that the type of data can support that output.
5. Match the capability to the outcome. Use the AI types already covered in AI fundamentals.
6. Check the skills and time available, then size the budget.

Look first at repetitive, time-consuming work. Work that needs judgment from many inputs, or where waiting costs money, can also be worth assessing.

| Function | Candidate capability | Outcome to evaluate |
|---|---|---|
| Customer operations | Summarize support conversations | Less time handling a case |
| Sales and marketing | Draft outreach or marketing content | Better qualified leads or lower content costs |
| Research and development | Find information across research documents | Easier access to relevant research |
| Software development | Assist development work | Earlier delivery of product changes |

### Exam cues

- If the question says choose a model before stating a problem, think define the user benefit first, because capability selection depends on the outcome.
- If the question says vague transformation proposal, think frequency, impact and boundaries, because these make the problem assessable.
- If the question says plenty of data but of another type, think data fit, because volume does not replace relevant content.
- If the question says budget approved before a goal, think outcome first, because the target decides what must be funded.
- If the question says outputs require unavailable information, think revise the proposal, because AI needs sufficient inputs.

### Remember

- Name the user and the expected benefit.
- Decide in this order: outcome, feasibility, budget.
- A function name alone does not define a use case.

> **Trap:** Starting with an impressive tool leaves the business problem undefined. Choose the task and outcome before choosing the AI approach.
