---
title: What drives the running cost of AI
level: foundational
order: 65
facts:
  - id: inference-volume
    text: "Training has an end point, but inference goes on for as long as people use the model, and its capacity needs grow with users and queries."
    source: https://aws.amazon.com/blogs/publicsector/building-national-foundation-models/
  - id: training-cost
    text: Developing a foundation model from scratch can cost millions of dollars.
    source: https://aws.amazon.com/what-is/foundation-models/
  - id: absorbed
    text: Building on a pre-trained foundation model is faster and cheaper than training a separate model from the ground up.
    source: https://aws.amazon.com/what-is/foundation-models/
  - id: prompt-length
    text: Shorter prompts and controlled response sizes reduce the cost of a generative AI workload.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/cost-optimization.html
  - id: history
    text: In a long conversation, each new turn adds to the text the model must read, so later turns cost more.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/aws-tokenomics-strategy/
  - id: unit-cost
    text: As AI adoption grows, total inference cost can rise while the cost of each unit falls.
    source: https://aws.amazon.com/blogs/enterprise-strategy/you-can-manage-forecast-and-evaluate-ai-costs/
  - id: ranges
    text: An AI budget should use conservative, base and aggressive ranges instead of one exact figure.
    source: https://aws.amazon.com/blogs/enterprise-strategy/you-can-manage-forecast-and-evaluate-ai-costs/
  - id: outcomes
    text: AI cost should be judged against the business outcome, because a cheap service with unusable output saves nothing.
    source: https://aws.amazon.com/blogs/enterprise-strategy/you-can-manage-forecast-and-evaluate-ai-costs/
  - id: freeze
    text: A sudden freeze on AI spending also stops the work that creates value, so the aim is clear accountability.
    source: https://aws.amazon.com/executive-insights/cfo/
cards:
  - id: ai-strategy-093
    q: An AI assistant worked well in a small pilot. Usage then doubles each month. Which cost will grow, and why?
    a: "Inference cost. It follows the number of requests, so it rises with adoption.\nThe pilot bill does not predict the cost at full scale."
    facts: [inference-volume, unit-cost]
  - id: ai-strategy-094
    q: A company compares training its own large model with using a ready-made foundation model. How do their costs differ?
    a: "Training is a large cost paid before any use, and it returns with each retraining.\nWith a ready-made model the supplier has paid it, and the customer pays mainly for use."
    facts: [training-cost, absorbed]
  - id: ai-strategy-095
    q: An assistant sends a long block of instructions and the whole chat history with every request. How can the business lower the bill without changing the model?
    a: "Shorten the instructions, limit the response size and keep only recent or summarized history.\nA small saving repeats on every request."
    facts: [prompt-length, history]
  - id: ai-strategy-096
    q: To save money, a manager moves every AI task to the cheapest model. Staff now rewrite most answers. Is this a saving?
    a: "No. Unusable output has no value at any price.\nCompare cost with the result, and choose the lowest cost that still meets the quality target."
    trap: true
    facts: [outcomes]
  - id: ai-strategy-097
    q: AI spending rises and finance proposes to stop all AI use. What is a better first response?
    a: "Find the owner and the value of each use. Keep what its KPI justifies and correct or stop the rest.\nA full freeze also ends the useful work."
    trap: true
    facts: [freeze, outcomes]
  - id: ai-strategy-098
    q: A finance team asks for next year's exact AI cost before usage is known. What should the sponsor provide?
    a: A range with a conservative, a base and an aggressive case. Update it as real usage appears.
    facts: [ranges]
---
Training is the work of building a model from data. Inference is using the finished model to produce an answer. Training is paid mostly before launch, while inference is paid as long as people use the service. Knowing which cost applies helps a business forecast the bill and control it.

### How it works

1. Decide which phase creates the cost: training or inference.
2. For training, estimate the size and complexity of the model, the amount of data and how often it will be retrained.
3. For inference, estimate requests, the length of each request and the length of each answer.
4. Plan with ranges, because adoption is hard to predict.
5. Reduce waste in each request before reducing use.
6. Compare the remaining cost with the value shown by the KPIs.

| Cost | When it is paid | What makes it grow |
|---|---|---|
| Training | When a model is built or retrained | Larger models, more data, frequent retraining |
| Inference charged per request | With every use | More requests, longer prompts, longer answers |
| Inference on reserved capacity | While the capacity runs | Capacity size and running time, even with little traffic |

### Exam cues

- If the question says cost grew after a successful launch, think inference volume, because each request has a cost.
- If the question says long instructions or long chats, think shorter prompts and history, because the saving repeats on every call.
- If the question says always use the cheapest model or cap all requests, think cost per outcome, because poor results also have a cost.
- If the question says exact forecast for a new service, think ranges, because usage is uncertain.

### Remember

- Inference is the cost that continues.
- A ready-made foundation model removes the initial training cost.
- The right spend is the amount the results justify.

> **Trap:** The lowest AI bill is not always the best result. Limits that are too strict can remove more value than cost.
