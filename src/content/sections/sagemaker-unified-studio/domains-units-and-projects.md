---
title: Domains, domain units and projects
level: associate
order: 10
facts:
  - id: domain
    text: A domain is the organizing entity that connects assets, users and projects, and a company can create one domain for the enterprise or several for different business units.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/working-with-domains.html
  - id: domain-types
    text: Identity Center-based domains authenticate users with IAM Identity Center, while IAM-based domains use IAM roles for sign-in and data access, with one IAM role per project and one such domain per account per Region.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/iam-based-domains.html
  - id: units
    text: Domain units organize assets and other entities by business unit or team, form a tree with parent units, and delegate authorization from account owners to domain unit owners.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/concepts.html
  - id: user-policies
    text: Domain unit authorization policies control who may create domain units or projects and manage membership, and a grant can cascade to child domain units.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/assign-authorization-policies-to-users-in-domain-unit.html
  - id: project-policies
    text: Other domain unit policies say which projects may create glossaries, metadata forms and custom asset types.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/assign-authorization-policies-to-projects-in-domain-unit.html
  - id: project
    text: A project is a boundary within a domain for one business use case, with owners who add or remove members as owners or contributors.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/concepts.html
  - id: project-role
    text: A subscription made for a project gives the access to the project role, so every member of that project can use the data.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/subscribe-to-data-assets-managed.html
  - id: profiles
    text: A project profile is an administrator-made template made of blueprints, such as all capabilities, SQL analytics, generative AI application development or a custom set.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/project-profiles.html
  - id: blueprints
    text: Blueprints set which tools and services are available to a project, either through its profile or deployed later on demand.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/blueprints.html
  - id: accounts
    text: Other AWS accounts can be associated with a domain so that resources are created and accessed in them, and the invited account must accept.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/associated-accounts.html
  - id: tip
    text: Trusted identity propagation carries each user's identity into the analytics engines, so data can be granted and audited per user even when users share an IAM role.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/trusted-identity-propagation.html
  - id: union
    text: With identity propagation, Lake Formation, S3 Access Grants and Redshift apply the union of the user's grants and the role's grants.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/trusted-identity-propagation.html
cards:
  - id: sagemaker-unified-studio-001
    q: A company wants each business area to decide for itself who can create SageMaker Unified Studio projects, inside one shared domain. What should it use?
    a: "**Domain units** with their own owners and authorization policies.\nSeparate domains are not needed to delegate within one."
    facts: [units, user-policies]
  - id: sagemaker-unified-studio-002
    q: An analyst and an engineer need the same notebooks, data and compute for one use case in SageMaker Unified Studio. What groups them?
    a: "A **project**.\nA domain unit is for governing an area, a project is for working together."
    facts: [project, units]
  - id: sagemaker-unified-studio-003
    q: A new member joins a SageMaker Unified Studio project that already subscribed to a table. Is a new subscription needed?
    a: "No. The access was granted to the **project role**.\nAll members of the project can use it."
    trap: true
    facts: [project-role]
  - id: sagemaker-unified-studio-004
    q: An administrator wants every new SageMaker Unified Studio project for SQL users to come with the same set of tools. What is configured?
    a: "A **project profile** made of the needed blueprints.\nThe blueprints define the tools and services."
    facts: [profiles, blueprints]
  - id: sagemaker-unified-studio-005
    q: A SageMaker Unified Studio domain must create project resources in a second AWS account. What is needed?
    a: "**Associate** that account with the domain.\nThe other account must accept the request."
    facts: [accounts]
  - id: sagemaker-unified-studio-006
    q: Members of a SageMaker Unified Studio project share one IAM role, but each must only query the rows granted to that person. What enables this?
    a: "**Trusted identity propagation**.\nLake Formation can then grant and audit per user."
    facts: [tip]
  - id: sagemaker-unified-studio-007
    q: A SageMaker Unified Studio team turns on trusted identity propagation and grants a user less than the project role has. Is the user now limited to the smaller grant?
    a: "No. The **union** of both sets of grants applies.\nReview the role grants as well."
    trap: true
    facts: [union]
  - id: sagemaker-unified-studio-008
    q: A company signs users in to SageMaker Unified Studio with existing IAM roles and wants no per-user directory setup. Which domain type fits?
    a: "An **IAM-based domain**.\nIt uses IAM roles for sign-in and data access, one domain per account per Region."
    facts: [domain-types]
---
SageMaker Unified Studio organizes work in three levels. The domain holds everything, domain units split its governance, and projects are where people work. A mental model: unit answers who governs, project answers who works together.

### How it works

1. An administrator creates a domain and associates other accounts if needed.
2. Domain units form a tree by business area, each with owners and authorization policies.
3. Project profiles define which blueprints a new project gets.
4. A user creates a project, adds members and works with the project's permissions.

| Level | Answers | Holds |
|---|---|---|
| Domain | What belongs to the organization | Users, assets, projects, accounts |
| Domain unit | Who governs this area | Owners and authorization policies |
| Project | Who works together on this goal | Members, data, code, compute, permissions |

A blueprint creates the tools and resources. A project profile bundles blueprints into a template.

### Exam cues

- If the question says delegate governance to business areas, think domain units.
- If the question says a team collaborates on one use case, think project.
- If the question says standard tools for new projects, think project profile.
- If the question says per-user data access or audit with a shared role, think trusted identity propagation.

### Remember

- Two domain types: Identity Center-based and IAM-based.
- Project members are owners or contributors.
- Unit grants can cascade to child units.

> **Trap:** Access for a project follows the project role, not each person. Removing someone from the project removes their route to it, but identity propagation also adds the person's own grants.
