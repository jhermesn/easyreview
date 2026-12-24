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
  - id: baseline-tests
    text: Before changing an application, AWS recommends running automated functional and performance tests on the current version as a baseline and comparing the results after the change.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-replatforming-cots-applications/testing-validating-application.html
  - id: test-scope
    text: Functional tests confirm that code does what its requirements specify. Test coverage shows how much of the code the tests run, and high coverage does not guarantee that the code is correct.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp02.html
  - id: git-hooks-path
    text: Git hooks kept in a tracked folder run only after each developer sets core.hooksPath to that folder in the clone.
    source: https://aws.amazon.com/blogs/devops/accelerating-development-workflows-with-kiro-cli-as-a-pre-commit-and-git-hook-agent/
  - id: kiro-headless
    text: Kiro CLI runs without a person with kiro-cli chat --no-interactive and an API key in KIRO_API_KEY; API keys need a paid Kiro plan.
    source: https://aws.amazon.com/blogs/devops/building-a-slack-powered-ai-development-agent-with-kiro-cli-and-headless-authentication/
  - id: optional-tests
    text: Kiro marks some spec tasks, such as property-based tests, as optional by default, and you can change them to required.
    source: https://aws.amazon.com/blogs/dotnet/reimagining-windows-forms-applications-with-kiro-and-blazor/
  - id: steering-scope
    text: Global steering files in ~/.kiro/steering/ are used across projects and workspace files in .kiro/steering/ in one; when they conflict, the workspace file wins.
    source: https://aws.amazon.com/jp/blogs/news/stop-repeating-yourself/
  - id: inclusion
    text: Steering files marked always load in every session, fileMatch files load when the agent works on files they cover, and manual files load on demand.
    source: https://aws.amazon.com/blogs/architecture/publishing-lms-courses-with-a-kiro-scorm-pipeline/
  - id: test-hook
    text: A file-save hook with an agent prompt can create a missing test file for the saved source file, or add tests for untested functions.
    source: https://aws.amazon.com/startups/prompt-library/kiro-project-init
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
  - id: kiro-018
    q: A team asks an AI assistant to refactor code that has no tests and must keep its behavior. What comes first?
    a: "Automated tests that record the current behavior as a baseline.\nRun them again after the change and compare."
    facts: [baseline-tests]
  - id: kiro-019
    q: All automated tests pass after an AI-assisted rewrite. Does that prove the new version behaves exactly like the old one?
    a: "No. Tests confirm only the behavior they cover.\nAdd tests for the untested cases before you rely on the result."
    trap: true
    facts: [test-scope]
  - id: kiro-020
    q: A repository contains a folder of Git hooks that call Kiro CLI, but they do not run on a new clone. What is missing?
    a: "`git config core.hooksPath` with that folder, run once in each clone.\nCommitting the folder does not activate the hooks."
    trap: true
    facts: [git-hooks-path]
  - id: kiro-021
    q: A script on a server must call Kiro CLI with no browser sign-in. What does it need?
    a: The `--no-interactive` option and an API key in `KIRO_API_KEY`.
    facts: [kiro-headless]
  - id: kiro-022
    q: A Kiro implementation plan lists property-based tests, but the agent can skip them. How does a team enforce them?
    a: Change those tasks from optional to required in the plan.
    facts: [optional-tests]
  - id: kiro-014
    q: A developer's global Kiro steering says one thing about code style and the project's workspace steering says another. Which applies in that project?
    a: "The **workspace** steering in `.kiro/steering/`.\nGlobal files in `~/.kiro/steering/` are the default for all workspaces."
    facts: [steering-scope]
  - id: kiro-015
    q: A long Kiro troubleshooting guide should enter the context only when a developer asks for it. Which steering inclusion mode fits?
    a: "**manual**.\nIt loads on demand. `always` would load it every time."
    facts: [inclusion]
  - id: kiro-016
    q: Whenever a source file is saved in Kiro, missing unit tests for the new code should be written. What should be configured?
    a: "A **File Save hook** with an agent prompt that creates the test file or adds tests for untested functions."
    facts: [test-hook]
---
Kiro brings AI agents into the whole delivery loop: it writes code and tests from reviewed specs and runs checks through hooks, while the pipeline gates what ships. Its settings live in `.kiro/` in the repository, so the whole team shares them.

### How it works

1. Steering files give the agent standing rules: `.kiro/steering/` for one workspace, `~/.kiro/steering/` for all. Inclusion is `always`, `fileMatch` or `manual`.
2. A spec moves through requirements (in EARS notation), design and tasks, each reviewed before code. Bug-fix specs list behavior that must not change.
3. Agent hooks fire on a file save, a tool call or a finished task. Shell hooks run fixed commands such as tests; Ask Kiro hooks prompt the agent to review its own work.
4. Guided by a spec or hook, Kiro can write property-based tests that try many random inputs.
5. In the pipeline, CodeBuild runs scanners and tests, a Lambda invoke action can check thresholds, an LLM can pre-screen the pull request, and a CodePipeline manual approval action pauses for a human before production.

### Exam cues

- If the question says run a fixed check automatically on a Kiro event, think agent hooks, because a shell hook runs the command when the event fires.
- If the question says shared rules for every AI coding session, think steering files, because the agent loads them at session start.
- If the question says AI-written code needs a person's sign-off before production, think a CodePipeline manual approval action, because it stops the pipeline and notifies reviewers through SNS.
- If the question says change old code without breaking its behavior, think baseline tests first, because the comparison shows what changed.
- If the question says run Kiro CLI in a script or pipeline, think headless mode with an API key, because there is nobody to sign in.

### Remember

- AI review assists; a human keeps the merge decision.
- AWS suggests two approval points: after security scans and before production.
- Git ignores a tracked hooks folder until `core.hooksPath` points to it.

> **Trap:** The agent that wrote the code shouldn't review it. Use a separate reviewer, ideally a different model.
