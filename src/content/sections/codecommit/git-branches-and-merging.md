---
title: Git branches, commits and merging
level: associate
order: 15
facts:
  - id: isolate
    text: "A branch separates work on a new version of files from the default branch, so the default branch is not affected."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-create-branch.html
  - id: create-switch
    text: "git branch with a name only creates a local branch; git checkout -b creates it and switches to it."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-basic-git.html
  - id: stage
    text: "git add puts files in the pending commit, git commit records that commit in the local repo, and git status shows what is and is not in the pending commit."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-basic-git.html
  - id: push
    text: "git push sends local commits to the remote repository; -u on the first push stores the remote and branch, so later pushes and pulls can omit them."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-sync-changes.html
  - id: pull
    text: "git pull brings commits from a branch of the remote repository into the local repo and takes the remote name and the branch name."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-sync-changes.html
  - id: fetch
    text: "git fetch gets information about the branches of the remote repository into the local repo; you still switch to a branch with git checkout."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-basic-git.html
  - id: merge
    text: "git merge merges the named branch into the branch that is currently checked out."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-basic-git.html
  - id: replay
    text: "A Git rebase replays local changes on top of the remote ones; Pull in SageMaker Unified Studio repositories works this way."
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/working-with-repositories.html
  - id: rebase-history
    text: "git rebase changes the history of a repository, so commits can appear out of order."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-view-commit-details.html
  - id: merge-strategies
    text: "In CodeCommit a fast-forward merge moves the branch reference and creates no merge commit, a squash merge adds one commit without the individual history, and a three-way merge adds a merge commit and keeps every commit."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-merge-pull-request.html
  - id: short-branches
    text: "AWS guidance recommends short-lived branches, merged back often into the develop or main branch, with code review through pull requests."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/best-practices-for-git-based-development.html
cards:
  - id: codecommit-033
    q: "Which single Git command creates a local branch and switches to it?"
    a: "`git checkout -b <name>`. `git branch <name>` creates the branch but leaves you on the current one."
    facts: [create-switch]
  - id: codecommit-034
    q: "A developer ran `git add` and `git commit`, but the change is not in the AWS CodeCommit repository. What is missing?"
    a: "`git push`. A commit is recorded only in the local repo until it is pushed."
    trap: true
    facts: [stage, push]
  - id: codecommit-035
    q: "A new local branch must be published to AWS CodeCommit so that later pushes need no arguments. Which command fits?"
    a: "`git push -u origin <branch>`. The -u option stores the remote and branch names."
    facts: [push]
  - id: codecommit-036
    q: "In Git, which command brings the newest commits of the remote main branch into your local copy: `git pull origin main` or `git push origin main`?"
    a: "`git pull origin main`. Pull takes the remote name and the branch; push sends your commits the other way."
    facts: [pull, push]
  - id: codecommit-037
    q: "In Git, you are on `main` and run `git merge feature`. Which branch receives the changes?"
    a: "`main`, because merge brings the named branch into the current one."
    facts: [merge]
  - id: codecommit-038
    q: "A Git feature branch is behind the shared branch. Which operation replays its commits on top of the newer ones, and what is the side effect?"
    a: "Rebase. It changes the history, so commits can appear out of order."
    facts: [replay, rebase-history]
  - id: codecommit-039
    q: "An AWS CodeCommit pull request has many small commits. Which merge strategy leaves one commit on the destination branch?"
    a: "Squash. Fast-forward and three-way merges keep the individual commits."
    facts: [merge-strategies]
  - id: codecommit-040
    q: "A data team edits the same AWS Glue script and often breaks the shared version. Which Git practice limits this?"
    a: "One short-lived branch per change, merged back often through a reviewed pull request. Work on a branch does not affect the default branch."
    facts: [isolate, short-branches]
---
Version control keeps a history of code, such as ETL scripts and pipeline definitions, and lets several people change it at once. Each change starts on a branch and returns to the main branch after review. These Git commands work with CodeCommit and with other Git hosts.

### How it works

1. Create a branch and switch to it with `git checkout -b`.
2. Edit files, choose what goes into the next commit with `git add`, and check it with `git status`.
3. Record the change locally with `git commit`. Nothing has left your machine yet.
4. Publish the branch with `git push -u origin <branch>`. Later pushes need only `git push`.
5. Bring in the work of others with `git pull`, then open a pull request to merge the branch.

| Command | What it does | Confused with |
|---|---|---|
| `git branch <name>` | Creates a branch and stays where you are | `git checkout -b`, which also switches |
| `git add` | Puts changes in the pending commit | `git commit`, which records them |
| `git commit` | Records the pending commit in the local repo | `git push`, which sends it to the remote |
| `git fetch` | Gets information about remote branches | `git pull`, which brings commits into the local branch |
| `git merge <other>` | Merges another branch into the current one | `git rebase`, which replays commits and changes history |

### Exam cues

- If the question says create a branch and start work on it in one command, think `git checkout -b`, because `git branch` does not switch.
- If the question says a teammate cannot see your commit, think `git push`, because a commit stays local until it is pushed.
- If the question says get the latest commits from the remote branch, think `git pull` with the remote and branch names, because `git push` goes the other way.
- If the question says put your commits on top of the latest changes, think rebase, because it replays them there and does not only join the branches.
- If the question says keep every commit and also record the merge, think three-way merge, because squash leaves one commit and fast-forward adds no merge commit.

### Remember

- Order of work: branch, add, commit, push, pull request.
- `git merge` changes the branch you are on, not the branch you name.
- `-u` on the first push saves the remote and branch for later pushes and pulls.

> **Trap:** Rebase and merge both bring in newer work, but only rebase changes the history, so commits can then appear out of order.
