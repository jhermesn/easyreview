---
title: Expanding AI to more teams
level: foundational
order: 85
facts:
  - id: support-capacity
    text: Preparing to move from Launch to Scale includes stronger support, with automated incident response and capacity planning.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: readiness-check
    text: AWS rollout guidance recommends a short readiness check before each new team joins and a review of the results after launch; the check covers governance, integration, enablement and measurement.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
  - id: regular-review
    text: A regular review, such as monthly, should combine user feedback, task measurements, support tickets and usage trends, and give each action an owner and a date.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
  - id: two-routes
    text: As usage grows, questions about how to use an AI tool should follow a different route from technical problems, or champions turn into a help desk.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
  - id: package
    text: "A way of working that succeeds in one team can be packaged for a similar team: the task, the starter tool and a champion who can show it."
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
  - id: usage-value
    text: The number of active users shows that people use an AI tool, but it does not show whether their work became faster or better.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
  - id: review-tiers
    text: Review levels based on the data, the audience and the actions of each use case let teams see what they can start at once and what needs approval first.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
  - id: shortcuts
    text: A pilot often takes shortcuts, such as one shared credential or missing document permissions, that must be fixed before more teams join.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
  - id: real-access
    text: People from each job should test an AI tool with their own access rights, because administrator accounts can hide access problems.
    source: https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/
cards:
  - id: ai-adoption-070
    q: An AI service keeps its speed and answer quality as users double, but help requests pile up. What did the expansion plan miss?
    a: Support capacity. Human help must be planned for the larger user base, even when the technology copes.
    trap: true
    facts: [support-capacity, regular-review]
  - id: ai-adoption-071
    q: Support tickets grow faster than the team can close them during a rollout. What should leaders do before adding the next department?
    a: Review the tickets and fix the causes or add support first. Support evidence should guide the pace of expansion.
    facts: [regular-review, readiness-check]
  - id: ai-adoption-072
    q: An AI tool worked well in one department. What should happen before the next department joins?
    a: A short readiness check of governance, connections to its systems, training and support, and how results will be measured.
    facts: [readiness-check]
  - id: ai-adoption-073
    q: Leaders call an AI rollout a success because the number of active users is high. What evidence is missing?
    a: Proof that the work improved, such as time or rework before and after on specific tasks. Use alone does not show value.
    trap: true
    facts: [usage-value]
  - id: ai-adoption-075
    q: A pilot connected to business documents with one shared account. Can the same setup serve the whole company?
    a: No. Shared access can show documents to people who should not see them. Fix access before expanding.
    trap: true
    facts: [shortcuts]
  - id: ai-adoption-076
    q: Tests by the administrators passed, but employees in a new department cannot open the data they need. How should the test have been run?
    a: With people from each job doing their own tasks under their own access rights.
    facts: [real-access]
  - id: ai-adoption-077
    q: Local AI champions spend all day on technical faults. What should change?
    a: Give technical problems their own support route, and keep champions for helping colleagues use AI in their work.
    facts: [two-routes]
---
A solution that works for one team meets new conditions in the next one: more people, other systems, other data and more questions. Expansion depends on support and local readiness as much as on the technology.

### How it works

1. Fix the shortcuts taken in the pilot, especially shared access and missing permissions.
2. Check readiness every time a team is about to join, and agree on the measures to compare later.
3. Forecast support work. More users bring more questions and exceptions, even when the service stays fast and accurate.
4. Reuse what worked. Give the next team the task, the starter tool and a champion who can show it.
5. Hold a regular review and use its findings to set the pace of expansion.

| Readiness area | Question to answer before a new team joins |
|---|---|
| Governance | Are permissions, review levels and owners set? |
| Integration | Are its systems connected, and did its own staff test the access? |
| Enablement | Is there a first task, a champion and a support route? |
| Measurement | Is there a baseline, a success measure and a review date? |

### Exam cues

- If the question says quality and speed hold but requests for help grow, think support capacity, because people handle exceptions.
- If the question says a high number of users, think task results, because use does not prove value.
- If the question says all requests wait for one review, think review levels based on risk, because low-risk uses need less control.
- If the question says a new department has other systems or rules, think a new readiness check, because the first team's evidence does not cover it.

### Remember

- Check readiness team by team.
- Support tickets are evidence for the pace of a rollout.
- Fix pilot shortcuts before adding users.

> **Trap:** A stable service does not mean the organization is ready to grow. Support staff can be overloaded while every technical measure looks good.
