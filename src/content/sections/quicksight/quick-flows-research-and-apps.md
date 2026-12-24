---
title: AWS Quick flows, automation, research and apps
level: professional
order: 72
facts:
  - id: flows-fit
    text: "Quick Flows suits shorter personal and team tasks, such as reports, drafts and ticket replies."
    source: https://docs.aws.amazon.com/quick/latest/userguide/using-amazon-quick-automate.html
  - id: automate-fit
    text: "Quick Automate suits long-running, high-volume company processes, such as invoices and loan applications, that run independently of one user."
    source: https://docs.aws.amazon.com/quick/latest/userguide/using-amazon-quick-automate.html
  - id: automate-extra
    text: "Quick Automate adds control flow logic, case management, error handling and custom code, and it can create tasks for human review or approval."
    source: https://docs.aws.amazon.com/quick/latest/userguide/using-amazon-quick-automate.html
  - id: automate-plan
    text: "Quick Automate is available only in Quick accounts provisioned through the AWS Management Console, not in Free or Plus accounts."
    source: https://docs.aws.amazon.com/quick/latest/userguide/using-amazon-quick-automate.html
  - id: automate-enterprise
    text: "Of the Quick plans for organizations, AWS points to the Enterprise plan for multi-step workflows with Quick Automate."
    source: https://aws.amazon.com/quick/pricing/
  - id: flow-create
    text: "To create a Quick flow, you describe the process in chat. Quick builds the flow, and you test it and publish it."
    source: https://docs.aws.amazon.com/quick/latest/userguide/flows-creating.html
  - id: flow-test
    text: "A test run of a Quick flow performs every step for real, including steps that send email or update other systems."
    source: https://docs.aws.amazon.com/quick/latest/userguide/flows-creating.html
  - id: research-sources
    text: "For a Quick Research run you choose the sources: web search, uploaded files, spaces, dashboards, knowledge bases, connected applications and third-party datasets."
    source: https://docs.aws.amazon.com/quick/latest/userguide/select-research-materials.html
  - id: research-focus
    text: "Adding more material to Quick Research can make the run longer and the findings less focused."
    source: https://docs.aws.amazon.com/quick/latest/userguide/select-research-materials.html
  - id: research-web
    text: "In Quick Research you can list websites to prefer and websites to avoid, and review a draft plan before the run starts. A preferred website is not guaranteed to be used."
    source: https://docs.aws.amazon.com/quick/latest/userguide/select-research-materials.html
  - id: app-parts
    text: "Quick apps are web applications built from a description. They can embed Quick Sight visuals, call connectors, use built-in AI inference, read spaces and keep data in key-value storage."
    source: https://docs.aws.amazon.com/quick/latest/userguide/using-amazon-quick-apps.html
  - id: app-data
    text: "Sharing a Quick app does not share the datasets it reads, so each user needs read access to them. An app that uses live datasets cannot be public."
    source: https://docs.aws.amazon.com/quick/latest/userguide/apps-limitations.html
cards:
  - id: quicksight-086
    q: "A process must handle thousands of invoices, with error handling and human approval. Quick Flows or Quick Automate?"
    a: "**Quick Automate**. It suits long-running, high-volume processes and adds error handling and review tasks.\nQuick Flows suits short personal and team tasks."
    facts: [automate-fit, automate-extra, flows-fit]
  - id: quicksight-087
    q: "One team wants a weekly summary drafted for it in AWS Quick, without code. Quick Flows or Quick Automate?"
    a: "**Quick Flows**. It suits shorter tasks for a person or a team.\nThe team describes the process in chat, tests the flow and publishes it."
    facts: [flows-fit, flow-create]
  - id: quicksight-088
    q: "A team on a self-service AWS Quick Plus plan looks for Quick Automate and cannot find it. Why?"
    a: "Quick Automate is only in accounts provisioned through the **AWS Management Console**.\nFor multi-step automation AWS points to the Enterprise plan."
    trap: true
    facts: [automate-plan, automate-enterprise]
  - id: quicksight-089
    q: "Is it safe to test a new AWS Quick flow with the real customer mailing list?"
    a: "No. A test run performs **every step for real**, including sending email.\nUse test recipients and sample data."
    trap: true
    facts: [flow-test]
  - id: quicksight-090
    q: "An AWS Quick Research report is slow and unfocused after a user added every file they had. What should change?"
    a: "Select **fewer, more relevant** sources.\nMore material can lengthen the run and blur the findings."
    trap: true
    facts: [research-focus]
  - id: quicksight-091
    q: "In Quick Research, how can a user steer the web sources before the run starts?"
    a: "List websites to **prefer** and to **avoid**, then review the draft plan.\nA preferred website may still not be used."
    facts: [research-web]
  - id: quicksight-092
    q: "A Quick app opens for a colleague, but its live charts have no data they can read. What is missing?"
    a: "Read access to the **datasets** behind the app.\nSharing the app does not share its data."
    trap: true
    facts: [app-data]
  - id: quicksight-093
    q: "A company needs a small internal tool with a Quick Sight chart, a form and an AI summary. Nobody on the team can code. Which AWS Quick feature fits?"
    a: "**Apps in Quick**. You describe the tool, and the app can embed visuals, store data and use built-in AI inference."
    facts: [app-parts]
---
AWS Quick can do work as well as answer questions. The features differ in how long the work runs and who owns it.

### How it works

1. The user describes the task in natural language.
2. Quick builds a flow, an automation, a research plan or an app from the description.
3. The user reviews the draft, tests it and refines it in the conversation.
4. The user publishes or shares the result.

| Feature | Use it for | Do not use it for |
|---|---|---|
| Quick Flows | Short, repeated tasks of a person or a team | High-volume company processes |
| Quick Automate | Long-running processes with error handling, code and approvals | A quick personal task |
| Quick Research | A cited report from chosen sources | A repeated business process |
| Apps in Quick | An internal web tool built from a description | A public site on live datasets |

### Exam cues

- If the question says high volume, exceptions and approvals, think Quick Automate, because it adds control flow, error handling and review tasks.
- If the question says any employee automates a routine task, think Quick Flows, because it needs no code.
- If the question says a report must rest on certain sources, think of the source selection in Quick Research, because you choose what each run may use.

### Remember

- Quick Automate is not in the Free and Plus plans.
- A flow test is a real run.
- Sharing an app and sharing its datasets are separate steps.

> **Trap:** More sources do not mean a better research report. They can make it slower and less focused.
