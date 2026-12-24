---
title: CodeConnections and common pipeline failures
level: associate
order: 120
facts:
  - id: pending-status
    text: A connection created with the AWS CLI or CloudFormation is PENDING by default, and it must be completed in the console to become AVAILABLE; the CLI cannot update a pending connection.
    source: https://docs.aws.amazon.com/dtconsole/latest/userguide/connections-update.html
  - id: azure-devops
    text: A connection can link to an Azure DevOps repository, in addition to providers such as GitHub, GitLab and Bitbucket; installed Azure provider types on a host are not supported.
    source: https://docs.aws.amazon.com/dtconsole/latest/userguide/supported-versions-connections.html
  - id: both-prefixes
    text: A CodePipeline service role for a connection source should allow both codeconnections:UseConnection and codestar-connections:UseConnection on the connection, because different code paths call each.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodestarConnectionSource.html
  - id: prefix-match
    text: Connections exist under the codeconnections and the older codestar-connections service prefixes, and the prefix of a resource in an IAM policy must match the prefix of that resource.
    source: https://docs.aws.amazon.com/dtconsole/latest/userguide/rename.html
  - id: selected-repositories
    text: When the GitHub connector app is limited to selected repositories, the other repositories are not accessible or visible to CodePipeline.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/connections-github.html
  - id: github-owner
    text: Creating a GitHub connection for an organization repository requires the organization owner; for a repository outside an organization, the repository owner.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/troubleshooting.html
  - id: full-clone-build
    text: With full clone output from a connection source, the CodeBuild service role also needs UseConnection permission on the connection.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/troubleshooting.html
  - id: path-filter-limits
    text: A trigger with a file path filter might not start the pipeline when the filtered branch is first created, and CodePipeline checks only the first 100 changed files.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/troubleshooting.html
  - id: one-repo-two-branches
    text: Several source actions of one pipeline that point to different branches of the same connected repository are not supported, so only one branch triggers; use a pipeline per branch.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/troubleshooting.html
  - id: bucket-region
    text: A pipeline that uses an artifact bucket in a different Region from the pipeline fails with InternalError and code JobFailed.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/troubleshooting.html
  - id: list-bucket
    text: A CodeCommit source action checks that the artifact bucket exists, so a missing s3:ListBucket permission for the pipeline service role causes an S3 access denied error.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/troubleshooting.html
  - id: cfn-roles
    text: In a CloudFormation action, the RoleArn is the role CloudFormation assumes to operate on stack resources, while the action role needs the artifact bucket access to generate the signed template URL.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CloudFormation.html
cards:
  - id: codepipeline-061
    q: A CloudFormation template creates an AWS CodeConnections connection, and the CodePipeline source that uses it does not work. The connection shows PENDING. What is the fix?
    a: "Complete the pending connection in the Developer Tools console.\nThe handshake with the provider is finished there. The CLI cannot update a pending connection."
    trap: true
    facts: [pending-status]
  - id: codepipeline-062
    q: A CodePipeline service role allows only `codestar-connections:UseConnection`, but the connection ARN starts with `arn:aws:codeconnections`. What should the policy contain?
    a: "Allow both `codeconnections:UseConnection` and `codestar-connections:UseConnection` on the connection ARN.\nDifferent code paths call each action, and the resource prefix must match the connection."
    facts: [both-prefixes, prefix-match]
  - id: codepipeline-063
    q: A new GitHub repository does not appear for an existing CodePipeline connection, although other repositories of the same account work. What should be checked?
    a: "The repository access of the AWS Connector for GitHub app.\nRepositories that are not selected there are not visible to CodePipeline."
    facts: [selected-repositories]
  - id: codepipeline-064
    q: A CodePipeline connection source passes a full clone to CodeBuild, and the build cannot clone the repository although the pipeline role can use the connection. What is missing?
    a: "`UseConnection` permission on the connection for the **CodeBuild service role**.\nWith full clone, the build downloads the source itself."
    trap: true
    facts: [full-clone-build]
  - id: codepipeline-065
    q: A CodePipeline trigger filters pushes by file path. A push that creates the filtered branch starts nothing. Is the connection broken?
    a: "No. A file path filter might not match when the branch is first created.\nA very large change can also be missed, because only the first 100 files are checked."
    trap: true
    facts: [path-filter-limits]
  - id: codepipeline-066
    q: One CodePipeline pipeline has two connection source actions for two branches of the same repository, and only one branch starts it. What is the fix?
    a: "Use a separate pipeline for each branch.\nThis layout is not supported for connected repositories."
    facts: [one-repo-two-branches]
  - id: codepipeline-067
    q: A CodePipeline pipeline was defined with an existing S3 artifact bucket and fails with `InternalError` and code `JobFailed`. Which bucket setting should be checked first?
    a: "The bucket's Region.\nA bucket in a different Region from the pipeline produces this error."
    facts: [bucket-region]
  - id: codepipeline-068
    q: A CodePipeline CloudFormation action gets access denied while CloudFormation creates the stack resources. Which role should receive the resource permissions?
    a: "The role in the action's `RoleArn`, which CloudFormation assumes.\nThe pipeline and action roles move artifacts and call CloudFormation; they are not what creates the resources."
    trap: true
    facts: [cfn-roles]
---
AWS CodeConnections links AWS services to repositories hosted outside AWS. Most pipeline failures around it are about three things: the connection itself, the identity that uses it, and where artifacts are stored.

### How it works

1. A connection is created and the provider app is installed. One made with the CLI or CloudFormation stays `PENDING` until it is completed in the console.
2. The source action names the connection ARN, the repository and the branch.
3. The pipeline service role needs `UseConnection` on that ARN.
4. The source output goes to the artifact bucket, or CodeBuild clones the repository itself in full clone mode.
5. Later actions use their own roles. Read the failed action first, then find which identity it ran as.

| Symptom | Look at |
|---|---|
| Connection is `PENDING` | Finish it in the console |
| Repository not listed | App repository access, or who created the connection |
| Build cannot clone | CodeBuild service role |
| Some pushes start nothing | Path filter limits, two branches of one repository |
| `InternalError` / `JobFailed` | Artifact bucket Region |
| S3 access denied on a CodeCommit source | `s3:ListBucket` on the artifact bucket |
| Stack resources denied | The CloudFormation `RoleArn` |

### Exam cues

- If the question says the connection was created by infrastructure code and does not work yet, think `PENDING`, because the handshake needs a person in the console.
- If the question says full clone fails in the build, think CodeBuild role, because the build fetches the code itself.
- If the question says GitHub access is denied for a new connection, think organization owner or repository owner.

### Remember

- Allow both connection prefixes in the pipeline role.
- File path filters check only the first 100 changed files.
- One pipeline per branch when branches of one connected repository must trigger on their own.

> **Trap:** A connection that CloudFormation reports as created is not ready to use. It still needs to be completed in the console.

> **Trap:** The pipeline role being allowed to use a connection does not cover a CodeBuild full clone.
