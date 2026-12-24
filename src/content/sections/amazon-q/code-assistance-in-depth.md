---
title: Amazon Q Developer in the workflow
level: associate
order: 30
facts:
  - id: end
    text: Since May 15, 2026, no new Amazon Q Developer Free tier accounts or subscriptions can be created, and IDE plugins and paid subscriptions reach end of support on April 30, 2027, with Kiro as the successor.
    source: https://aws.amazon.com/blogs/devops/amazon-q-developer-end-of-support-announcement/
  - id: agentic
    text: Agentic coding in the IDE can read and write project files, propose diffs and run shell commands, including to generate unit tests and review code.
    source: https://aws.amazon.com/blogs/aws/amazon-q-developer-elevates-the-ide-experience-with-new-agentic-coding-experience/
  - id: agents-merged
    text: Agentic chat replaced the separate /dev, /doc, /test and /review agents in the IDE.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/doc-history.html
  - id: review
    text: Code review looks for security vulnerabilities, secrets, infrastructure as code issues, quality problems, deployment risks and risky third-party components.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/code-reviews.html
  - id: review-scope
    text: By default a code review covers only the changes in the active file, a review of the whole project or workspace can be requested, and test code and open source code are excluded from review.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/code-reviews.html
  - id: java
    text: Transformation upgrades Java versions in the IDE, first building the code in the source version, and you verify and accept the changes.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/code-transformation.html
  - id: context
    text: In IDE chat the @workspace feature is deprecated; context can be added with @file, @folder or @code.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/workspace-context.html
  - id: customization
    text: A customization makes inline suggestions and chat aware of your internal libraries, APIs and patterns, built from your repositories.
    source: https://aws.amazon.com/q/developer/faqs/
  - id: references
    text: The reference tracker flags suggestions similar to public code with the repository URL and license, or can filter them out.
    source: https://aws.amazon.com/q/developer/faqs/
  - id: cli
    text: The Amazon Q Developer CLI has become the Kiro CLI.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/command-line.html
  - id: mcp
    text: MCP servers connect Amazon Q Developer to external tools and services.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/qdev-mcp.html
  - id: console
    text: In the AWS Management Console, the AWS assistant, the new name of the Amazon Q Developer console chat, can diagnose common console errors and answer questions about your resources and costs.
    source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/features.html
cards:
  - id: amazon-q-008
    q: Developers want Amazon Q Developer suggestions to use their company's internal libraries and APIs. Which feature does this?
    a: "A **customization** built from the company's repositories."
    facts: [customization]
  - id: amazon-q-009
    q: A change spanning several files, plus new unit tests, must be made from a request in the Amazon Q Developer IDE chat. Is inline completion the right tool?
    a: "**No.** Use **agentic coding** in chat, which edits files and runs commands. Review the diffs."
    facts: [agentic, agents-merged]
  - id: amazon-q-010
    q: A team wants Amazon Q Developer to find hardcoded passwords and insecure infrastructure templates before commit. What is used?
    a: "**Code review**, which checks for secrets and infrastructure as code issues."
    facts: [review]
  - id: amazon-q-011
    q: A developer asks Amazon Q Developer to review code, and only the edits in one open file get findings. Why?
    a: "By default it reviews the **changes in the active file**.\nAsk for the project or workspace for a wider review."
    facts: [review-scope]
  - id: amazon-q-012
    q: An application must move to a newer Java version with Amazon Q Developer in the IDE. Are the changes applied without checks?
    a: "**No.** The code is first built in the source version, and you verify and accept the result."
    facts: [java]
  - id: amazon-q-013
    q: A company must know when an Amazon Q Developer suggestion resembles public code under a license. What provides this?
    a: "The **reference tracker**, which shows the source URL and license, or filters such suggestions."
    facts: [references]
  - id: amazon-q-014
    q: A new team wants to start using Amazon Q Developer in the IDE today. What should you advise?
    a: "**Use Kiro.** New Q Developer accounts and subscriptions closed on May 15, 2026, and the plugins end April 30, 2027."
    trap: true
    facts: [end]
  - id: amazon-q-015
    q: An assistant based on Amazon Q Developer must call a team's internal tools. What connects them?
    a: "**MCP servers**."
    facts: [mcp]
  - id: amazon-q-016
    q: A user gets a permissions or configuration error in the AWS Management Console and wants AI help diagnosing it. What offers it?
    a: "The **AWS assistant**, formerly the Amazon Q Developer chat in the console."
    facts: [console]
---
Amazon Q Developer helps at several points of development: while typing, in chat, in reviews and in upgrades. It is closed to new signups, with Kiro as the successor.

### How it works

| Need | Feature |
|---|---|
| Finish the line or function | Inline suggestions |
| Multi-file change, tests | Agentic coding in chat |
| Find security and quality problems | Code review |
| Newer Java version | Transformation |
| Use of internal libraries | Customizations |
| External tools | MCP servers |
| Console errors | AWS assistant |

1. Add context with files, folders or code.
2. Ask for the change or review.
3. Read the diff and findings.
4. Run tests in the pipeline and review generated code like any other code.

### Exam cues

- If the question says suggestions based on the company's own code, think customizations.
- If the question says secrets or insecure templates in the code, think code review.
- If the question says upgrade a Java application, think transformation.
- If the question says license of a similar public snippet, think reference tracker.

### Remember

- New signups closed May 15, 2026; end of support April 30, 2027.
- The command line tool is now the Kiro CLI.
- Review excludes test code and open source code.

> **Trap:** Test code is not covered by code review. Check generated tests yourself.
