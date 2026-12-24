---
title: Repositories and Git access
level: associate
order: 10
facts:
  - id: console-password
    text: "An IAM console sign-in password is separate from the generated Git credentials used for CodeCommit HTTPS access."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control.html#authentication
  - id: repository-encryption
    text: "CodeCommit encrypts repository data at rest and uses HTTPS or SSH encryption for data in transit."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/encryption.html
  - id: eb-codesource
    text: "The EB CLI can select a CodeCommit repository and branch as its deployment source."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/eb3-codesource.html#eb3-codesourceexample
  - id: private-git
    text: CodeCommit hosts private Git repositories without requiring users to operate source control servers.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html#welcome-introducing
  - id: git-workflow
    text: A repository stores files and their history; developers clone a local copy, commit changes locally, and push them to CodeCommit.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html#welcome-how-it-works
  - id: new-customers
    text: CodeCommit reopened new customer sign-ups and returned to full general availability on November 24, 2025, following its July 2024 de-emphasis.
    source: https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability/
  - id: git-credentials
    text: HTTPS Git credentials are a static username and password generated in IAM for an IAM user.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up.html#setting-up-standard
  - id: ssh-authentication
    text: SSH authenticates with a key pair whose public key is associated with an IAM user.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up.html#setting-up-other
  - id: temporary-authentication
    text: Federated and temporary access support git-remote-codecommit, which AWS recommends, or the AWS CLI credential helper; static HTTPS Git credentials and SSH cannot use rotating or temporary credentials.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/temporary-access.html
  - id: role-permissions
    text: A federated identity receives the permissions of its associated IAM role after authenticating.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/temporary-access.html
  - id: role-definition
    text: An IAM role is an identity with permissions that callers can assume.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
  - id: temporary-credentials
    text: Temporary credentials grant access for a limited lifetime and cannot be used after they expire.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html
  - id: regional-endpoint
    text: A CodeCommit repository belongs to an AWS Region, and Git connections must use that Region's endpoint.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/regions.html#regions-git
  - id: cloud9
    text: "AWS Cloud9, a browser-based development environment that can clone a CodeCommit repository, is no longer available to new customers."
    source: https://docs.aws.amazon.com/cloud9/latest/user-guide/welcome.html
  - id: iam-git-scope
    text: "IAM offers Git credentials, SSH keys and access keys for signing in to CodeCommit repositories."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_ssh-keys.html
  - id: gitlab-connection
    text: "For a GitLab source, CodePipeline uses a connection resource that you create for GitLab."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/connections-gitlab.html
  - id: large-files
    text: "For large files that change often, AWS suggests Amazon S3 versioning instead of CodeCommit, because Git may have to rebuild long chains of differences."
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html#welcome-alternate-services
  - id: gitflow
    text: "Gitflow merges feature branches into a develop branch and creates release branches from it; it suits scheduled releases."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/gitflow-branching-strategy.html
  - id: gitflow-limits
    text: "Gitflow is complex and does not fit teams that deploy to production many times in quick succession."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/advantages-and-disadvantages-of-the-gitflow-strategy.html
  - id: github-flow
    text: "GitHub Flow uses short-lived feature branches that are merged into main when they are ready and deployed as soon as they are merged."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/git-hub-flow-branching-strategy.html
  - id: github-flow-fit
    text: "GitHub Flow suits teams that want continuous delivery, and not teams with strict compliance or release processes."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/advantages-and-disadvantages-of-the-git-hub-flow-strategy.html
diagrams:
  - id: codecommit-role-access
    title: Access a repository in another account
    width: 800
    height: 240
    groups:
      - { label: Caller account, icon: group-aws-account, x: 20, y: 20, w: 220, h: 200, tone: user }
      - { label: Repository account, icon: group-aws-account, x: 300, y: 20, w: 480, h: 200, tone: security }
    nodes:
      - { id: caller, label: Developer, sub: git-remote-codecommit, icon: res-client, x: 45, y: 95, w: 170, h: 86, tone: user }
      - { id: role, label: IAM role, sub: Repository permissions, icon: identity-and-access-management, x: 330, y: 95, w: 180, h: 86, tone: security }
      - { id: repo, label: CodeCommit, sub: Private repository, icon: codecommit, x: 580, y: 95, w: 170, h: 86, tone: devtools }
    edges:
      - { from: caller, to: role, step: 1, label: Assume role }
      - { from: role, to: repo, step: 2 }
    steps:
      - The caller assumes the role configured for access in the repository account.
      - git-remote-codecommit uses role credentials to access the repository with that role's permissions.
cards:
  - id: codecommit-030
    q: "Can an IAM console password authenticate a Git client to AWS CodeCommit over HTTPS?"
    a: "Use IAM-generated Git credentials or another supported Git authentication method. The console password is separate."
    facts: [console-password, git-credentials]
  - id: codecommit-031
    q: "How does AWS CodeCommit protect repository contents during storage and Git transfer?"
    a: "It encrypts stored data and uses HTTPS or SSH for encrypted transfer."
    facts: [repository-encryption]
  - id: codecommit-032
    q: "How can the EB CLI use an AWS CodeCommit branch for deployments?"
    a: "Configure the repository and branch with eb codesource codecommit."
    facts: [eb-codesource]
  - id: codecommit-001
    q: "A team needs a private Git repository without operating its own source control server. How does AWS CodeCommit support its workflow?"
    a: "Use a CodeCommit repository. Developers clone it, commit changes locally, and push them to CodeCommit."
    facts: [private-git, git-workflow]
  - id: codecommit-002
    q: How can a Git client authenticate to CodeCommit?
    a: |-
      Use HTTPS Git credentials for an IAM user, SSH with an IAM user's associated public key, or git-remote-codecommit / the AWS CLI credential helper for temporary or federated access.
      A federated identity receives its IAM role's permissions.
    facts: [git-credentials, ssh-authentication, temporary-authentication, role-permissions]
  - id: codecommit-041
    q: "A team wants to version large model files that change often. Is AWS CodeCommit the right store?"
    a: "No. Keep the source code in CodeCommit and the large files in **Amazon S3 with versioning**.\nGit gets slow with big files that change often."
    trap: true
    facts: [large-files]
  - id: codecommit-042
    q: "A team using AWS CodePipeline deploys several times a day from one main branch. Which branching model fits, Gitflow or GitHub Flow?"
    a: "**GitHub Flow**. Short-lived branches merge into main and deploy at once.\nGitflow suits scheduled releases with a develop branch and release branches."
    facts: [github-flow, github-flow-fit, gitflow, gitflow-limits]
  - id: codecommit-043
    q: "Can IAM Git credentials give CodePipeline access to a GitLab repository?"
    a: "No. IAM Git credentials and SSH keys are for CodeCommit.\nCreate a connection to GitLab and use its ARN in the source action."
    trap: true
    facts: [iam-git-scope, gitlab-connection]
---
CodeCommit hosts private Git repositories so a team can track file history without running a source control server. Git is the version control system; a repository is the collection of files and their history.

### How it works

1. Create the repository in an AWS Region and use its regional Git endpoint.
2. Choose an authentication method, which proves the caller's identity. An IAM role is an identity with permissions that a caller can assume; federation lets an external sign-in use that role. Temporary credentials authorize access for a limited lifetime.
3. Clone the repository to make a local copy. Record local changes as commits, then push those commits to CodeCommit.

| Branching model | Branches | Fits |
|---|---|---|
| GitHub Flow | main and short-lived feature branches | Continuous delivery |
| Gitflow | develop, feature and release branches | Scheduled releases |

| Git access method | Identity and credentials | Use when |
|---|---|---|
| HTTPS Git credentials | IAM user with a static username and password | A Git tool accepts username/password authentication |
| SSH | IAM user with an associated public key | A Git client uses key-based SSH authentication |
| git-remote-codecommit | Temporary or federated role credentials | An external sign-in or assumed role needs Git access; AWS recommends this option |
| AWS CLI credential helper | Temporary or federated credentials | Git needs the AWS CLI to supply authentication |

### Exam cues

- If the question says version large binary files, think S3 versioning, because Git stores and rebuilds differences.
- If the question says scheduled releases, think Gitflow; if it says deploy each merge, think GitHub Flow.
- If the question says an IAM user signs in to the console but Git authentication fails, think separate Git credentials, because the console password is not the generated Git password.
- If the question says deploy from a CodeCommit branch with the EB CLI, think eb codesource, because it selects a repository and branch.
- If the question says a federated developer needs CodeCommit access, think git-remote-codecommit or the AWS CLI credential helper, because both support temporary credentials.
- If the question says a new AWS account needs a browser IDE and offers AWS Cloud9, think another tool, because Cloud9 is closed to new customers.

### Remember

- CodeCommit encrypts stored repository data and uses HTTPS or SSH for encrypted transfer.
- New customer sign-ups reopened on November 24, 2025, following the July 2024 de-emphasis.
- Use the Git endpoint for the repository's Region.
- IAM Git credentials work with CodeCommit only.

> **Trap:** An SSH key or static Git password does not make temporary credentials usable. Use git-remote-codecommit or the AWS CLI credential helper for temporary or federated access.
