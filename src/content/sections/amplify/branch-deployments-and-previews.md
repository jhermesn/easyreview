---
title: Branch deployments, previews and access control
level: associate
order: 20
facts:
  - id: autodetection
    text: Amplify branch autodetection connects and deploys new branches whose names match your patterns, such as release* or feature*.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/pattern-based-feature-branch-deployments.html
  - id: autodetection-access
    text: Branch autodetection access control sets password protection for all branches that Amplify connects automatically.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/pattern-based-feature-branch-deployments.html
  - id: global-access
    text: Amplify access control can use one user name and password for all connected branches or a separate one for a branch; the branch setting takes precedence.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/access-control.html
  - id: pr-preview
    text: An Amplify web preview deploys each pull request to its own URL, so reviewers can test it before the merge.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/pr-previews.html
  - id: preview-quota
    text: An Amplify app can have 50 branches by default, and each open pull request with a web preview uses one of them.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/pr-previews.html
  - id: preview-public
    text: For a public repository, Amplify previews are available only for apps that do not need an IAM service role.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/pr-previews.html
cards:
  - id: amplify-006
    q: Every Git branch that starts with `feature` must get its own AWS Amplify deployment without manual setup. Which setting does this?
    a: Branch autodetection with the pattern `feature*`.
    facts: [autodetection]
  - id: amplify-007
    q: Only the branches that AWS Amplify connects automatically must ask for a password, while the main site stays public. What do you use?
    a: "Branch autodetection access control.\nGlobal access control would also protect the main branch."
    trap: true
    facts: [autodetection-access, global-access]
  - id: amplify-008
    q: Reviewers must test a change on a live URL before it is merged. Which AWS Amplify feature fits?
    a: "Web previews for pull requests.\nBranch deployments follow branches, not pull requests."
    facts: [pr-preview]
  - id: amplify-009
    q: An AWS Amplify app has a global password and one branch has its own. Which password works for that branch?
    a: The one of the branch. It takes precedence over the global password.
    facts: [global-access]
  - id: amplify-010
    q: An AWS Amplify app with web previews cannot connect more branches. Why can open pull requests be the cause?
    a: Each pull request with a preview counts toward the quota of 50 branches per app.
    facts: [preview-quota]
  - id: amplify-011
    q: Web previews cannot be turned on for an AWS Amplify app in a public repository. What is the likely reason?
    a: The app needs an IAM service role.
    facts: [preview-public]
---
Amplify Hosting can give every Git branch and every pull request its own URL, so a team can test a change before it reaches users. Access control keeps those URLs away from the public.

### How it works

1. Turn on branch autodetection and enter the name patterns. Amplify connects and deploys matching branches.
2. Turn on access control for the automatically connected branches, or set one password for all branches.
3. Turn on web previews. Each pull request gets its own URL.

### Exam cues

- If the question says deploy branches by name pattern, think branch autodetection, because it connects matching branches without manual work.
- If the question says test pull requests before the merge, think web previews, because each one gets a unique URL.
- If the question says protect only the automatic branches, think autodetection access control, because the global setting covers every connected branch.

### Remember

- A branch password takes precedence over the global password.
- Previews count toward the 50 branches per app.

> **Trap:** A preview belongs to a pull request, and a branch deployment belongs to a branch. A name pattern does not create previews.
