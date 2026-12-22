---
title: Platform templates and end of support
level: associate
order: 10
facts:
  - id: purpose
    text: AWS Proton let platform teams define infrastructure and deployment tools as templates, and gave developers a self-service way to deploy with them.
    source: https://aws.amazon.com/proton/faqs/
  - id: template-kinds
    text: Environment templates covered shared resources, and service templates covered resources specific to one application.
    source: https://aws.amazon.com/proton/faqs/
  - id: workflow
    text: A platform engineer registered the templates and deployed environments; a developer picked a service template, entered its parameters and deployed.
    source: https://aws.amazon.com/proton/faqs/
  - id: versions
    text: Proton versioned its templates and showed which deployments were out of date.
    source: https://aws.amazon.com/proton/features/
  - id: end-support
    text: AWS Proton support ended on October 7, 2026. After that date the Proton console and Proton resources became inaccessible, while infrastructure already deployed stayed intact.
    source: https://aws.amazon.com/proton/
  - id: git-sync
    text: CloudFormation Git sync monitors a Git repository and updates a stack when a commit changes its template or stack deployment file.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync.html
diagrams:
  - id: proton-template-workflow
    title: Proton template workflow
    width: 800
    height: 160
    nodes:
      - { id: templates, label: Templates, x: 25, y: 43, w: 135, h: 56, tone: neutral }
      - { id: proton, label: Proton, x: 235, y: 35, w: 135, h: 72, tone: devtools, icon: proton }
      - { id: pipeline, label: Pipeline, x: 445, y: 35, w: 135, h: 72, tone: devtools, icon: codepipeline }
      - { id: service, label: Service instance, x: 650, y: 43, w: 145, h: 56, tone: neutral }
    edges:
      - { from: templates, to: proton, step: 1 }
      - { from: proton, to: pipeline, step: 2 }
      - { from: pipeline, to: service, step: 3 }
    steps:
      - Administrators register environment and service templates.
      - A developer selects a service template and Proton provisions a pipeline.
      - The pipeline deploys code to a service in an environment.
cards:
  - id: proton-001
    q: "A team is choosing an infrastructure automation service for a new workload. Is AWS Proton available for this purpose?"
    a: "No. AWS Proton support ended on October 7, 2026. For stacks driven by a Git repository, use CloudFormation Git sync."
    trap: true
    facts: [end-support, git-sync]
  - id: proton-006
    q: "A team replacing AWS Proton wants CloudFormation changes driven by a Git repository. Which feature fits?"
    a: "CloudFormation Git sync. A commit to the template or the stack deployment file updates the stack."
    facts: [git-sync]
---

AWS Proton was a platform service for deploying applications from standardized infrastructure templates. Support ended on October 7, 2026, so the workflow below is historical.

### How it works

1. A platform engineer registered environment templates for shared resources and service templates for applications.
2. A developer selected a service template and entered its parameters.
3. Proton provisioned the service, with a deployment pipeline when the template included one.
4. Proton versioned the templates and showed which deployments were out of date.

### Exam cues

- If the question says a team wants to use Proton for a new workload, remember that support has ended.
- If the question says CloudFormation changes should follow a Git repository, think CloudFormation Git sync, because a commit updates the stack.

### Remember

- Proton support ended on October 7, 2026, and deployed infrastructure stayed intact.

> **Trap:** Proton can still appear in an exam guide's service list. It is not available for new work.
