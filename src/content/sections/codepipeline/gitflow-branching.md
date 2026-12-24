---
title: Branches in Gitflow
level: associate
order: 45
facts:
  - id: main
    text: "In Gitflow, the main branch always holds the code that runs in production."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/branches-in-a-gitflow-strategy.html#main-branch
  - id: feature
    text: "A feature branch starts from develop and goes back to develop through a merge request."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/branches-in-a-gitflow-strategy.html#feature-branch
  - id: release
    text: "A release branch collects the features for the next version and can be deployed to test, staging and production."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/branches-in-a-gitflow-strategy.html#release-branch
  - id: release-merge-back
    text: "After the release is in production, its branch is merged into both main and develop, so fixes made on it are not lost."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/branches-in-a-gitflow-strategy.html#release-branch
  - id: bugfix
    text: "A bugfix branch starts from a release branch and corrects a release that is not in production yet."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/branches-in-a-gitflow-strategy.html#bugfix-branch
  - id: hotfix
    text: "A hotfix branch always starts from main and is for urgent fixes to production."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/branches-in-a-gitflow-strategy.html#hotfix-branch
cards:
  - id: codepipeline-094
    q: "Production has a serious bug, and the develop branch holds unfinished features. In Gitflow, from which branch does the hotfix start?"
    a: "From `main`, because it matches production.\nA branch from `develop` would bring the unfinished features into the fix."
    facts: [hotfix, main]
  - id: codepipeline-095
    q: "In Gitflow, a release branch has been deployed to production. Where must it be merged?"
    a: "Into `main` and `develop`.\nWithout the merge into `develop`, a later release could lose the fixes made on the release branch."
    trap: true
    facts: [release-merge-back]
  - id: codepipeline-096
    q: "In Gitflow, testing finds a defect in a release branch that is not in production. Which branch type fixes it?"
    a: "A `bugfix` branch from the release branch.\nA `hotfix` branch is for code that already runs in production."
    trap: true
    facts: [bugfix, hotfix]
  - id: codepipeline-097
    q: "Where does a feature branch start and end in Gitflow?"
    a: "It starts from `develop` and is merged back into `develop`.\nThe feature reaches production later, through a release branch."
    facts: [feature, release]
---

Gitflow gives each kind of change its own branch. The starting branch decides which other changes come along, so it is the detail to check first.

### How it works

1. Developers build features on branches from `develop`.
2. A release branch takes the state of `develop` for the next version.
3. The release branch goes through the test environments to production.
4. It is then merged into `main` and `develop`.

| Branch | Starts from | Purpose |
| --- | --- | --- |
| `feature` | `develop` | New work |
| `release` | `develop` | Prepare a version |
| `bugfix` | `release` | Fix a version before production |
| `hotfix` | `main` | Fix production quickly |

### Exam cues

- If the question says fix production without unfinished work, think a hotfix from `main`, because `main` matches production.
- If the question says a fix disappeared in the next version, think the missing merge into `develop`, because the next release starts there.

### Remember

- `main` is production. `develop` is the next version.
- Merge a finished release into both.

> **Trap:** A hotfix never starts from `develop`.
