---
title: AWS Quick as an AI assistant for work
level: foundational
order: 6
facts:
  - id: quick-purpose
    text: AWS Quick is an AI service for automating tasks, analyzing data, building web applications and doing research. People use it through chat in natural language.
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html
  - id: quick-managed
    text: AWS Quick is fully managed. The customer hosts no models, provisions no infrastructure and needs no machine learning expertise.
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html
  - id: quick-index
    text: Quick Index connects an organization's documents and data sources, so answers rest on the organization's own information.
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html
  - id: quick-flows
    text: Quick Flows lets any business user automate routine tasks. Quick Automate lets power users run end-to-end business processes.
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html
  - id: quick-research
    text: Quick Research investigates a topic across the web and the organization's data and delivers a report with citations.
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html
  - id: quick-sight-part
    text: AWS Quick evolved from Amazon QuickSight, which continues as Quick Sight, the dashboard and business intelligence feature of Quick.
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html
  - id: quick-seats
    text: AWS Quick plans are priced per user per month. Plans for organizations add a monthly infrastructure fee per account, and heavy agent use can add metered agent hours.
    source: https://aws.amazon.com/quick/pricing/
  - id: quick-permissions
    text: AWS Quick checks document permissions when it retrieves content only if the knowledge base was created with access control list (ACL) support. This choice cannot be changed later.
    source: https://docs.aws.amazon.com/quick/latest/userguide/ai-and-agent-security.html
cards:
  - id: quicksight-013
    q: "Employees need an AI assistant that answers from company documents, and the company has no machine learning team. Which AWS service fits with the least to build?"
    a: "AWS Quick. It is fully managed, connects company documents and data sources, and needs no model hosting or machine learning expertise."
    facts: [quick-managed, quick-index]
  - id: quicksight-014
    q: "A finance manager must forecast what AWS Quick will cost next year. Which number drives most of the estimate?"
    a: "The number of users on each plan, because Quick is priced per user per month. Add the account infrastructure fee and any metered agent hours."
    facts: [quick-seats]
  - id: quicksight-015
    q: "Is AWS Quick only a dashboard tool?"
    a: "No. Dashboards are its Quick Sight feature. Quick also offers chat, research, task automation and app building."
    trap: true
    facts: [quick-purpose, quick-sight-part]
  - id: quicksight-016
    q: "Which AWS Quick feature lets a business user without technical skills automate a repetitive task?"
    a: "Quick Flows. Quick Automate is for power users who orchestrate whole business processes."
    facts: [quick-flows]
  - id: quicksight-017
    q: "An analyst wants a sourced report that combines public information with the company's own data. Which AWS Quick feature produces it?"
    a: "Quick Research. It searches the web and connected company data and returns a report with citations."
    facts: [quick-research]
  - id: quicksight-018
    q: A company connects confidential documents to AWS Quick. Can it assume that each employee sees answers only from documents they may open?
    a: "No. The knowledge base must be created with access control list (ACL) support.\nWithout it, Quick does not enforce permissions for each document, and it cannot be added later."
    trap: true
    facts: [quick-permissions]
---
AWS Quick is a ready-made AI assistant for employees. A company buys seats and connects its data, and does not build an application.

### How it works

1. An administrator sets up Quick and connects documents, databases and applications.
2. For content with restricted access, the administrator creates the knowledge base with access control list (ACL) support, so Quick respects the permissions of each document.
3. Quick Index makes that content available, so answers rest on the organization's own information.
4. Employees ask questions in natural language, request research, or automate routine tasks with Quick Flows.
5. Quick Sight adds dashboards for people who need to explore numbers.

### Exam cues

- If the question says employees need an assistant and nobody can build one, think AWS Quick, because it is fully managed and needs no machine learning skills.
- If the question says the company is building its own customer-facing application on foundation models, think Amazon Bedrock, because Quick is a finished product for people at work.
- If the question says employees must see only permitted documents, think ACL support, because it must be chosen when the knowledge base is created.
- If the question says cost grows with headcount, think seat-based pricing, because Quick plans are priced per user.

### Remember

- Quick is priced per user per month, plus an account infrastructure fee on the plans for organizations.
- Quick Sight is one feature of Quick.
- Document permissions need a knowledge base created with ACL support.

> **Trap:** Seats that nobody uses still cost money. Check real usage before adding users to a plan.
