---
title: Git sync for stacks
level: associate
order: 340
facts:
  - id: two-files
    text: "Git sync monitors a Git repository for changes to two files, the CloudFormation template and a stack deployment file, and updates the stack when a commit changes either one."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync.html
  - id: deployment-file
    text: "The stack deployment file is JSON or YAML and holds the path of the template, the stack parameters and the tags."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync-concepts-terms.html
  - id: connection
    text: "Git sync reaches the repository through an AWS CodeConnections connection and supports GitHub, GitHub Enterprise, GitLab, GitLab self-managed and Bitbucket."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync-concepts-terms.html
  - id: branch
    text: "Git sync monitors only the selected branch, so a change must be committed to that branch to reach the stack."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync-walkthrough.html
  - id: comments
    text: "With comments on pull requests turned on, CloudFormation posts what will change in the stack on the pull request before it updates the stack."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync.html
  - id: role
    text: "Git sync needs an IAM role with permissions to create, describe and execute change sets, to validate templates and to put EventBridge rules and targets."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync-prereq.html
  - id: status
    text: "The Git sync tab of a stack shows the repository sync status and the latest commits applied, and it can retry the latest commit."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync-status.html
cards:
  - id: cloudformation-265
    q: "A team wants an AWS CloudFormation stack to update when a template change is merged in GitHub, with no pipeline to build. What fits?"
    a: "**CloudFormation Git sync**.\nIt watches the template and the stack deployment file and updates the stack after a commit."
    facts: [two-files, connection]
  - id: cloudformation-266
    q: "With AWS CloudFormation Git sync, where are the stack's parameter values changed?"
    a: "In the **stack deployment file** in the repository.\nA commit to that file updates the stack, even if the template is unchanged."
    facts: [deployment-file, two-files]
  - id: cloudformation-267
    q: "Reviewers must see how a pull request will change an AWS CloudFormation stack managed by Git sync. What is turned on?"
    a: "**Comments on pull requests**.\nCloudFormation then posts the planned stack changes before it updates the stack."
    facts: [comments]
  - id: cloudformation-268
    q: "A commit to a feature branch does not update a stack that uses AWS CloudFormation Git sync. Is the sync broken?"
    a: "Probably not. Git sync watches **only the selected branch**.\nMerge the change into that branch."
    trap: true
    facts: [branch]
  - id: cloudformation-269
    q: "Which AWS service connects AWS CloudFormation Git sync to a GitLab or Bitbucket repository?"
    a: "**AWS CodeConnections**.\nGit sync also needs an IAM role that can work with change sets."
    facts: [connection, role]
  - id: cloudformation-270
    q: "A stack using AWS CloudFormation Git sync did not change after a merge to the monitored branch. Where should the search start?"
    a: "The **Git sync tab** of the stack.\nIt shows the sync status and the latest commits, and can retry the last one."
    facts: [status]
---
Git sync keeps a CloudFormation stack in step with files in a Git repository. The repository holds the wanted state, and a commit is the deployment.

### How it works

1. Connect the Git provider with AWS CodeConnections.
2. Create the stack with **Sync from Git** and choose the repository, branch, template path and deployment file path.
3. Give Git sync an IAM role.
4. Merge the pull request that Git sync opens. CloudFormation then creates the stack.
5. Later commits to the template or the deployment file on that branch update the stack.

| Need | Choice |
|---|---|
| Update one stack from Git | Git sync |
| Build, test and approve in several stages | A pipeline such as CodePipeline |
| Preview a change by hand | Change set |

### Exam cues

- If the question says a stack must follow a Git repository with the least setup, think Git sync, because no pipeline is needed.
- If the question says show stack changes in the pull request, think Git sync comments, because they describe the change before the update.
- If the question says a commit had no effect, think the monitored branch, because other branches are ignored.

### Remember

- Two files are watched: the template and the stack deployment file.
- Parameters and tags live in the deployment file.
- Pull request comments are an option.

> **Trap:** Git sync updates a stack. It does not build code or run tests, so application delivery still needs a pipeline.
