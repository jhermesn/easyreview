---
title: Environment management and migration
level: professional
order: 20
facts:
  - id: environment-template
    text: Platform teams registered templates for environments, which are shared resources, and for services, which are resources specific to one application.
    source: https://aws.amazon.com/proton/faqs/
  - id: existing-infrastructure
    text: Platform teams could onboard an environment they already had, including shared resources such as a VPC, and developers deployed to it as to any Proton environment.
    source: https://aws.amazon.com/proton/features/
  - id: end-support
    text: AWS Proton support ended on October 7, 2026. After that date the Proton console and Proton resources became inaccessible, while infrastructure already deployed stayed intact.
    source: https://aws.amazon.com/proton/
  - id: catalog-difference
    text: Proton was a deployment workflow tool for modern applications. AWS Service Catalog stores, shares and governs infrastructure as code templates and creates individual stacks from them.
    source: https://aws.amazon.com/proton/faqs/
  - id: git-sync
    text: CloudFormation Git sync monitors a repository for changes to two files, the stack template and a stack deployment file with its parameters, and updates the stack when a commit changes either one.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync.html
  - id: git-sync-comments
    text: When the feature is enabled, Git sync comments on a pull request with the changes it will make to the stack before updating it.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync.html
cards:
  - id: proton-002
    q: "In a historical AWS Proton design, several applications needed shared infrastructure. Which template defined those common resources?"
    a: "An environment template. Service templates defined the resources specific to one application."
    facts: [environment-template]
  - id: proton-003
    q: "Before AWS Proton support ended, could a platform team keep an existing VPC and still let developers deploy to it through Proton?"
    a: "Yes. The team onboarded the existing shared resources as an environment, and developers deployed to it as usual."
    facts: [existing-infrastructure]
  - id: proton-004
    q: "A team used AWS Proton to deploy infrastructure through CloudFormation. What happened to the deployed infrastructure when Proton support ended?"
    a: "It stayed intact in the team's account. Only Proton itself became inaccessible."
    facts: [end-support]
  - id: proton-005
    q: "Can a team continue using the AWS Proton console to automate infrastructure after support ended?"
    a: "No. The Proton console and Proton resources became inaccessible after October 7, 2026."
    trap: true
    facts: [end-support]
  - id: proton-007
    q: "Which two files does CloudFormation Git sync watch in a repository to keep a stack current?"
    a: "The CloudFormation template and the stack deployment file, which holds the stack's parameters. A commit that changes either one updates the stack."
    facts: [git-sync]
  - id: proton-008
    q: "AWS Proton is gone. Which AWS service lets a platform team store, share and govern approved infrastructure as code templates?"
    a: "AWS Service Catalog. It creates individual stacks from the governed templates; Proton was a deployment workflow tool for applications."
    facts: [end-support, catalog-difference]
  - id: proton-009
    q: "How can reviewers see what a pull request will change in a stack managed by CloudFormation Git sync?"
    a: "Enable pull request comments. Git sync then describes the stack changes on the pull request before it updates the stack."
    facts: [git-sync-comments]
revised:
  - date: 2026-12-22
    note: "Cards now cover Service Catalog and how Git sync works, because AWS removed the Proton user guide."
    cards: [proton-007, proton-008, proton-009]
  - date: 2026-11-23
    note: The card now covers Git sync pipeline features.
    cards: [proton-009]
---
AWS Proton gave developers self-service access to infrastructure that a platform team defined in templates. Support ended on October 7, 2026, so this page covers what the service did and what to use now.

### How it works

1. An environment template defined shared resources. A service template defined the resources of one application.
2. A platform team could also onboard shared resources it already had, such as a VPC, as an environment.
3. When support ended, the console and Proton resources became inaccessible. Deployed infrastructure stayed intact.
4. For Git-driven stacks, CloudFormation Git sync watches the template and the stack deployment file, and updates the stack after a commit.
5. For governed, shareable templates, AWS Service Catalog stores and shares them and creates stacks from them.

### Exam cues

- If the question says a new workload should use Proton, reject it, because support has ended.
- If the question says stacks should follow a Git repository, think CloudFormation Git sync, because it updates a stack when its template or deployment file changes.
- If the question says teams need approved, shareable templates, think Service Catalog, because it governs infrastructure as code templates.

### Remember

- Proton support ended on October 7, 2026.
- Git sync watches two files: the template and the stack deployment file.

> **Trap:** Intact infrastructure does not mean Proton still works. The console and the Proton resources became inaccessible.
