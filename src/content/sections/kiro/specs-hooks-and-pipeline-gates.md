---
title: Specs, hooks and pipeline gates
level: associate
order: 20
facts:
  - id: kiro-folder
    text: Kiro keeps its guardrail settings in the repository under .kiro/, so steering, specs and hooks are versioned and shared by the whole team.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: steering
    text: Steering documents are Markdown files in .kiro/steering/ that the agent loads at the start of a session as standing rules; a fileMatch pattern can load a rule only for matching files.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: specs
    text: Kiro specs move through three reviewed phases, requirements written in EARS notation, design and tasks, before the agent writes code.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: bugfix-spec
    text: A bug-fix spec lists the behavior that must keep working, which limits unrequested changes by the agent.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: hooks
    text: Kiro agent hooks fire on events such as a file save, a tool call or the end of a task; shell hooks run fixed commands such as linters and tests, and Ask Kiro hooks send a prompt to the agent.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: hook-task-done
    text: A hook that runs when a task completes can ask the agent to check the result against the spec, look for edge cases without tests and flag files changed outside the task.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: pbt
    text: Following a spec or a hook, Kiro can write property-based tests that run many randomized inputs to find edge cases.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: ai-review
    text: In a pipeline, an LLM reviewer can screen each pull request for spec compliance, out-of-scope edits and insecure patterns before a person reviews it; the merge decision stays with a human.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: separate-reviewer
    text: AWS advises that the agent that wrote the code should not review it, and suggests a different model for review where practical.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: gates
    text: For AI-generated code, CodeBuild actions run scanners and fail on a non-zero exit code, Lambda invoke actions can compare results with thresholds, and CodePipeline manual approval actions pause for a reviewer and notify through Amazon SNS.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
  - id: two-approvals
    text: AWS suggests two human approval points for agent-written changes, one after the security scans and one before production after integration tests.
    source: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/
cards:
  - id: kiro-007
    q: "A team wants Kiro to run a fixed test command automatically on a file-save event. Which Kiro feature does this?"
    a: "An agent hook on the file-save event, set up as a shell hook that runs the test command."
    facts: [hooks]
  - id: kiro-008
    q: When the agent finishes a task, the team wants it to check the work against the spec and look for untested edge cases. What should they configure?
    a: An Ask Kiro hook that runs on task completion.
    facts: [hooks, hook-task-done]
  - id: kiro-009
    q: Every developer's Kiro session must follow the same coding and security rules. Where do these rules go?
    a: In steering documents under .kiro/steering/, committed to the repository and loaded at session start.
    facts: [steering, kiro-folder]
  - id: kiro-010
    q: What are the three phases of a Kiro spec?
    a: Requirements (in EARS notation), design and tasks, each reviewed before code is written.
    facts: [specs]
  - id: kiro-011
    q: A team wants tests that try hundreds of random inputs against a function to find edge cases. What kind of test can Kiro generate for this?
    a: Property-based tests.
    facts: [pbt]
  - id: kiro-012
    q: A pipeline should pause AI-generated changes for a person to approve before production. Which CodePipeline feature does this?
    a: A manual approval action, which stops the pipeline and sends an SNS notification to reviewers.
    facts: [gates, two-approvals]
  - id: kiro-013
    q: Should the same agent session that wrote a change also be its pull request reviewer?
    a: No. AWS advises a separate reviewer, ideally a different model, and a human still makes the merge decision.
    trap: true
    facts: [separate-reviewer, ai-review]
---
Kiro brings AI agents into the whole delivery loop: it writes code and tests from reviewed specs and runs checks through hooks, while the pipeline gates what ships. Its settings live in `.kiro/` in the repository, so the whole team shares them.

### How it works

1. Steering files in `.kiro/steering/` give the agent standing rules at session start; `fileMatch` limits a rule to matching files.
2. A spec moves through requirements (in EARS notation), design and tasks, each reviewed before code. Bug-fix specs list behavior that must not change.
3. Agent hooks fire on a file save, a tool call or a finished task. Shell hooks run fixed commands such as tests; Ask Kiro hooks prompt the agent to review its own work.
4. Guided by a spec or hook, Kiro can write property-based tests that try many random inputs.
5. In the pipeline, CodeBuild runs scanners and tests, a Lambda invoke action can check thresholds, an LLM can pre-screen the pull request, and a CodePipeline manual approval action pauses for a human before production.

### Exam cues

- If the question says run a fixed check automatically on a Kiro event, think agent hooks, because a shell hook runs the command when the event fires.
- If the question says shared rules for every AI coding session, think steering files, because the agent loads them at session start.
- If the question says AI-written code needs a person's sign-off before production, think a CodePipeline manual approval action, because it stops the pipeline and notifies reviewers through SNS.

### Remember

- AI review assists; a human keeps the merge decision.
- AWS suggests two approval points: after security scans and before production.

> **Trap:** The agent that wrote the code shouldn't review it. Use a separate reviewer, ideally a different model.
