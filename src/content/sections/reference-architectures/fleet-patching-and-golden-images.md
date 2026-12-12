---
title: Golden images and fleet patching across accounts and Regions
level: associate
order: 170
facts:
  - id: image-pipeline
    text: An Image Builder pipeline automates creating and updating AMIs and container images.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html#what-is-image-builder
  - id: ami-recipe
    text: An image recipe defines a base image and components for an output AMI.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html#image-builder-concepts
  - id: container-recipe
    text: A container recipe defines a base image and components for an output container image.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html#image-builder-concepts
  - id: component-steps
    text: A component is a sequence of customization or test steps described in a YAML or JSON document.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/create-component-yaml.html#create-component-yaml
  - id: pipeline-config
    text: A pipeline combines a recipe with infrastructure and distribution configurations.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html#image-builder-concepts
  - id: build-environment
    text: Infrastructure configuration defines the EC2 environment used to build and test images.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/manage-infra-config.html#manage-infra-config
  - id: container-ecr
    text: A container pipeline can distribute Docker images to ECR repositories in target Regions.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/start-build-container-pipeline.html#start-build-container-pipeline
  - id: workflow-stages
    text: Image Builder workflow stages run in the order Build, Test and Distribution; a stage starts after the previous included stage succeeds.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/manage-image-workflows.html#wf-stages
  - id: test-gate
    text: Image Builder distributes an image only after all configured tests succeed.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html#image-builder-features
  - id: ami-test-instance
    text: AMI testing launches a new EC2 instance from the image created during the build stage.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/manage-components.html#manage-components
  - id: container-test-host
    text: Container workflow tests run on the same instance used for building.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/manage-components.html#manage-components
  - id: ami-distribution
    text: AMI distribution settings can copy images to other Regions and target accounts or grant launch permission to accounts, organizations and organizational units.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/cr-upd-ami-distribution-settings.html#create-ami-distribution-config
  - id: destination-role
    text: Each destination account needs EC2ImageBuilderDistributionCrossAccountRole with the Ec2ImageBuilderCrossAccountDistributionAccess managed policy and trust for the source account.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/cross-account-dist.html#cross-account-dist-prereqs
  - id: encrypted-keys
    text: Encrypted cross-account distribution requires source KMS key policies granting destination access and an inline KMS policy on the destination distribution role.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/cross-account-dist.html#cross-account-dist-prereqs
  - id: default-key
    text: An AMI backed by snapshots encrypted with the default AWS managed key cannot be shared across accounts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sharingamis-explicit.html#sharingamis-explicit
  - id: launch-sharing
    text: AMI launch sharing retains ownership, permits launching rather than modifying the shared AMI, and is limited to the AMI Region.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sharingamis-explicit.html#sharingamis-explicit
  - id: copied-ami
    text: Cross-account Image Builder distribution delivers an AMI that the destination account can launch or modify.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/cross-account-dist.html#cross-account-dist
  - id: ami-regional
    text: AMIs are Region-specific and can be copied to another Region.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html
  - id: cross-region-share
    text: To share an AMI in another Region, copy it to that Region and share the copy there.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sharingamis-explicit.html#considerations-for-sharing-AMI-with-accounts
  - id: template-update
    text: A new launch template applies to new instances; existing instances keep their original configuration until replaced, for example by instance refresh.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/update-auto-scaling-group.html#update-auto-scaling-instances
  - id: instance-refresh
    text: An instance refresh replaces group instances using an updated launch template or instance configuration.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-overview.html#instance-refresh-overview
  - id: refresh-optional-rollback
    text: Rolling instance refresh supports instance warmup, checkpoints, and optional rollback.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-overview.html#instance-refresh-how-it-works
  - id: refresh-failure-rollback
    text: Instance refresh auto rollback can reverse a failed refresh or one stopped by a configured CloudWatch alarm in ALARM.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html
  - id: rollback-disabled
    text: Instance refresh auto rollback is disabled by default.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-instance-refresh-default-values.html#understand-instance-refresh-default-values
  - id: rollback-version
    text: Instance refresh rollback requires a desired configuration and an explicit numbered previous launch template version; $Latest, $Default, and Parameter Store AMI aliases are not supported.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html
  - id: managed-node
    text: A node is managed by Systems Manager when SSM Agent is installed on it and can reach the service.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/what-is-systems-manager.html#what-is-systems-manager
  - id: node-permissions
    text: EC2 node permissions can come from an IAM instance profile or Default Host Management Configuration.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-instance-permissions.html#setup-instance-permissions
  - id: node-profile
    text: An instance profile passes an IAM role to an EC2 instance.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-instance-permissions.html#instance-profile-add-permissions
  - id: unmanaged-check
    text: The Config rule ec2-instance-managed-by-systems-manager reports NON_COMPLIANT for running EC2 instances whose SSM Agent is stopped or terminated. Service-managed appliances that intentionally omit the agent can also be flagged, with no customer remediation available.
    source: https://docs.aws.amazon.com/config/latest/developerguide/ec2-instance-managed-by-systems-manager.html
  - id: patch-baseline
    text: Patch baselines define rules and explicit lists for approving or rejecting patches.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-predefined-and-custom-patch-baselines.html#patch-manager-baselines-custom
  - id: patch-group-tags
    text: Patch groups use the case-sensitive tag keys Patch Group or PatchGroup.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-patch-groups.html#patch-group-tags
  - id: baseline-mapping
    text: A managed node belongs to one patch group.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-patch-groups.html#patch-group-tags
  - id: baseline-registration
    text: A patch group can register one baseline per operating system type.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-patch-groups.html#patch-group-tags
  - id: patch-scan-install
    text: Approved patches are installed by an Install operation, while Scan only reports patch compliance.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html#patch-manager-aws-runpatchbaseline-parameters-operation
  - id: patch-failed
    text: FAILED means an approved patch could not be installed; AWS directs operators to review command output.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-compliance-states.html#patch-manager-compliance-states
  - id: maintenance-window
    text: A maintenance window defines a schedule, duration, targets and registered tasks.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows.html#maintenance-windows
  - id: window-patch
    text: AWS-RunPatchBaseline can run as a maintenance-window task to patch managed nodes.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html#patch-manager-aws-runpatchbaseline
  - id: window-scope
    text: A maintenance window targets nodes in one account-Region pair; Quick Setup patch policies support multiple account-Region pairs.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-policies.html#patch-manager-policies
  - id: state-association
    text: A State Manager association binds an SSM document, parameters, targets and a schedule to maintain a desired configuration.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/state-manager-about.html#state-manager-about
  - id: state-new-nodes
    text: State Manager attempts to apply associations when matching managed nodes come online for the first time.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/state-manager-about.html#state-manager-about-scheduling
  - id: state-compliance
    text: Systems Manager Compliance reports association Compliant or Non-compliant status and the assigned severity.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/compliance-about.html#compliance-about-association
  - id: inventory-metadata
    text: Inventory collects metadata such as application versions, file attributes, network configuration, Windows updates, services and tags rather than file contents.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-inventory.html#systems-manager-inventory
  - id: compliance-current
    text: Systems Manager Compliance reports current patch, association and custom compliance data.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/compliance-about.html#compliance-about
  - id: command-target
    text: Run Command runs command documents on managed nodes targeted by IDs, tags or a resource group.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-targeting
  - id: automation-runbook
    text: Automation runbooks orchestrate maintenance and deployment actions, including calls to AWS APIs and actions on managed nodes.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/documents.html#what-are-document-types
diagrams:
  - id: fleet-patching-and-golden-images
    title: Build once, distribute images, and operate a managed fleet
    width: 1440
    height: 1400
    groups:
      - { label: Factory Region, x: 20, y: 20, w: 360, h: 700, tone: devtools, icon: group-region }
      - { label: Factory account, x: 40, y: 60, w: 320, h: 640, tone: devtools, icon: group-aws-account }
      - { label: Build VPC, x: 60, y: 230, w: 280, h: 170, tone: network, icon: group-virtual-private-cloud-vpc }
      - { label: Workload Region A, x: 400, y: 20, w: 590, h: 1340, tone: neutral, icon: group-region }
      - { label: Workload acct A, x: 420, y: 60, w: 550, h: 1300, tone: neutral, icon: group-aws-account }
      - { label: Fleet VPC, x: 440, y: 670, w: 520, h: 160, tone: network, icon: group-virtual-private-cloud-vpc }
      - { label: Workload Region B, x: 1010, y: 20, w: 410, h: 1340, tone: neutral, icon: group-region }
      - { label: Workload acct B, x: 1030, y: 60, w: 370, h: 1300, tone: neutral, icon: group-aws-account }
    nodes:
      - { id: pipeline, label: Image Builder, sub: recipe + configs, x: 80, y: 120, w: 230, h: 86, tone: devtools, icon: ec2-image-builder, info: "Combines an image recipe, components, infrastructure configuration and distribution configuration. Build, Test and Distribution run in order." }
      - { id: test-instance, label: Test instance, sub: AMI + container, x: 80, y: 270, w: 230, h: 86, tone: compute, icon: res-ec2-instance, info: "AMI tests launch a new instance from the build image. Container workflow tests use the build instance." }
      - { id: ecr, label: ECR repository, sub: container output, x: 220, y: 430, w: 130, h: 86, tone: storage, icon: elastic-container-registry }
      - { id: source-key, label: KMS key, sub: key policies, x: 80, y: 560, w: 230, h: 86, tone: security, icon: key-management-service, info: "For encrypted cross-account AMIs, the source key policy grants destination access; the destination distribution role also needs an inline KMS policy." }
      - { id: role-a, label: Dist role, sub: source trust, x: 450, y: 220, w: 180, h: 86, tone: security, icon: identity-and-access-management, info: "Each destination account needs EC2ImageBuilderDistributionCrossAccountRole, its managed distribution policy, and trust for the source account." }
      - { id: role-b, label: Dist role, sub: source trust, x: 1050, y: 140, w: 190, h: 86, tone: security, icon: identity-and-access-management, info: "Each destination account needs EC2ImageBuilderDistributionCrossAccountRole, its managed distribution policy, and trust for the source account." }
      - { id: images-a, label: AMI copy, sub: account A, x: 500, y: 370, w: 200, h: 86, tone: compute, icon: res-ec2-ami, info: "Cross-account distribution delivers a copy that the destination account can launch or modify." }
      - { id: images-b, label: AMI copy, sub: Region B, x: 1050, y: 300, w: 190, h: 86, tone: compute, icon: res-ec2-ami, info: "AMIs are Regional; copy the image to another Region before sharing or launching it there." }
      - { id: previous, label: Prior version, sub: numbered template, x: 750, y: 240, w: 180, h: 86, tone: compute, icon: ec2 }
      - { id: template, label: Launch template, sub: updated configuration, x: 500, y: 560, w: 200, h: 86, tone: compute, icon: ec2 }
      - { id: asg, label: Auto Scaling, sub: instance refresh, x: 750, y: 560, w: 180, h: 86, tone: compute, icon: ec2-auto-scaling }
      - { id: fleet, label: Fleet instances, sub: SSM Agent + profile, x: 750, y: 700, w: 180, h: 86, tone: compute, icon: res-ec2-instance, info: "Systems Manager management requires SSM Agent and service connectivity. EC2 node permissions can come from an instance profile." }
      - { id: unmanaged, label: Unmanaged EC2, sub: agent or path missing, x: 500, y: 700, w: 180, h: 86, tone: compute, icon: res-ec2-instance }
      - { id: ssm, label: Systems Manager, sub: managed nodes, x: 500, y: 850, w: 180, h: 86, tone: mgmt, icon: systems-manager }
      - { id: patch, label: Patch Manager, sub: baseline + group, x: 750, y: 830, w: 180, h: 86, tone: mgmt, icon: systems-manager }
      - { id: state, label: State Manager, sub: Inventory + Compliance, x: 450, y: 980, w: 180, h: 86, tone: mgmt, icon: systems-manager, info: "Associations maintain desired configuration; Inventory gathers node metadata and Compliance reports current patch and association status." }
      - { id: window, label: Maintenance, sub: patch schedule, x: 750, y: 960, w: 180, h: 86, tone: mgmt, icon: systems-manager }
      - { id: commands, label: Automation, sub: runbooks + command, x: 750, y: 1110, w: 180, h: 86, tone: mgmt, icon: systems-manager, info: "Automation runbooks orchestrate API and managed-node actions. Run Command runs documents on selected managed nodes." }
    edges:
      - { from: pipeline, to: role-a, step: 1 }
      - { from: pipeline, to: role-b, step: 1 }
      - { from: source-key, to: images-a, step: 2 }
      - { from: source-key, to: images-b, step: 2 }
      - { from: pipeline, to: test-instance, step: 3 }
      - { from: test-instance, to: ecr, step: 4 }
      - { from: role-a, to: images-a, step: 4 }
      - { from: role-b, to: images-b, step: 4 }
      - { from: images-a, to: template, step: 5 }
      - { from: template, to: asg, step: 5 }
      - { from: asg, to: previous, step: 11, dashed: true }
      - { from: asg, to: fleet, step: 5 }
      - { from: fleet, to: ssm, step: 6 }
      - { from: patch, to: fleet, step: 7 }
      - { from: window, to: patch, step: 7 }
      - { from: ssm, to: state, step: 8 }
      - { from: ssm, to: commands, step: 9 }
      - { from: unmanaged, to: ssm, step: 10, dashed: true }
      - { from: state, to: commands, step: 12, dashed: true }
    steps:
      - "Configure a trusted Image Builder distribution role in each destination account."
      - "For encrypted cross-account distribution, grant destination access in the source KMS key policy and give the destination role an inline KMS policy."
      - "Image Builder uses recipes and components with its infrastructure and distribution configurations; AMI tests launch a new instance, while container tests use the build instance."
      - "After configured tests succeed, distribute AMI copies to destination accounts and Regions, and send container images to ECR repositories in target Regions."
      - "Use an updated launch template for an instance refresh that replaces existing Auto Scaling group instances."
      - "Install SSM Agent and provide EC2 node permissions through an instance profile so the fleet can be managed by Systems Manager."
      - "Assign patch groups to baselines and schedule AWS-RunPatchBaseline tasks in maintenance windows; Scan reports status while Install applies approved patches."
      - "Use State Manager associations to maintain scheduled configuration; Inventory collects metadata and Compliance reports patch and association status."
      - "Use Automation runbooks to orchestrate operational steps and Run Command to run documents on selected managed nodes."
      - "If an instance is not managed, check SSM Agent, service connectivity and EC2 node permissions; the Config managed-node rule can report stopped or terminated agents."
      - "If an instance refresh fails, enabled auto rollback can return to the desired configuration using a supported previous launch template version."
      - "Install applies approved patches; Run Command runs command documents on selected managed nodes."
    facts: [image-pipeline, ami-recipe, container-recipe, component-steps, pipeline-config, build-environment, container-ecr, workflow-stages, test-gate, ami-test-instance, container-test-host, ami-distribution, destination-role, encrypted-keys, default-key, launch-sharing, copied-ami, ami-regional, cross-region-share, template-update, instance-refresh, refresh-optional-rollback, refresh-failure-rollback, rollback-disabled, rollback-version, managed-node, node-permissions, node-profile, unmanaged-check, patch-baseline, patch-group-tags, baseline-mapping, baseline-registration, patch-scan-install, patch-failed, maintenance-window, window-patch, window-scope, state-association, state-new-nodes, state-compliance, inventory-metadata, compliance-current, command-target, automation-runbook]
cards:
  - id: reference-architectures-322
    q: An operations team needs EC2 Image Builder to produce a tested AMI and a container image for ECR. Which pipeline resources and order fit?
    a: Use an AMI recipe and a container recipe with components, plus infrastructure and distribution configurations. Build and test the outputs before distributing them to ECR targets.
    facts: [ami-recipe, container-recipe, component-steps, pipeline-config, build-environment, workflow-stages, test-gate, ami-test-instance, container-test-host, container-ecr]
  - id: reference-architectures-323
    q: A company must deliver its EC2 Image Builder AMI to another account in multiple Regions, and place the container image in regional ECR repositories. What should it configure?
    a: Configure AMI distribution for the destination accounts and Regions, with the destination distribution role in each account. Set container distribution targets to the required regional ECR repositories.
    facts: [ami-distribution, destination-role, ami-regional, container-ecr]
  - id: reference-architectures-324
    q: An encrypted AMI is being distributed across accounts. Which KMS policies must allow the copy, and what limitation applies to snapshots encrypted with the default AWS managed key?
    a: The default AWS managed key cannot be shared across accounts. For encrypted cross-account distribution, the source key policy must grant destination access and the destination distribution role needs an inline KMS policy.
    trap: true
    facts: [default-key, encrypted-keys]
  - id: reference-architectures-325
    q: A recipient account must modify a shared AMI and use it in a second Region. What does launch sharing permit, and what is needed?
    a: Launch sharing retains ownership and permits launching, not modifying. Use a distributed copy when the destination must modify the AMI; to use an AMI in another Region, copy it there and share the copy.
    trap: true
    facts: [copied-ami, launch-sharing, ami-regional, cross-region-share]
  - id: reference-architectures-326
    q: A new launch template applies to new Auto Scaling instances, but existing instances keep their original configuration. What replaces the existing instances?
    a: An instance refresh replaces group instances using an updated launch template or instance configuration.
    trap: true
    facts: [template-update, instance-refresh]
  - id: reference-architectures-327
    q: An EC2 Auto Scaling instance refresh must recover automatically after a failed rollout. What should the release configure?
    a: Enable instance refresh auto rollback and provide a desired configuration with a supported, numbered previous launch template version. Auto rollback is off by default.
    trap: true
    facts: [refresh-optional-rollback, refresh-failure-rollback, rollback-disabled, rollback-version]
  - id: reference-architectures-328
    q: An EC2 instance is missing from Systems Manager Patch Manager and Fleet Manager. What should the operator check first?
    a: Check that SSM Agent is installed and can reach Systems Manager, then verify the instance profile or other EC2 node permissions. The Config managed-node rule can identify running instances with stopped or terminated agents.
    facts: [managed-node, node-permissions, node-profile, unmanaged-check]
  - id: reference-architectures-329
    q: A Systems Manager Patch Manager fleet needs different approved patches for test and production EC2 instances. How should it select each patch baseline?
    a: Tag the managed nodes with a Patch Group or PatchGroup value and register each group to the appropriate baseline. Baselines define which patches are approved or rejected.
    facts: [patch-baseline, patch-group-tags, baseline-mapping, baseline-registration]
  - id: reference-architectures-330
    q: A Systems Manager Patch Manager Scan reports missing approved patches, but the EC2 fleet remains unchanged. Which operation installs them?
    a: Run Install with AWS-RunPatchBaseline. Scan reports compliance only; inspect command output if an approved patch reports FAILED.
    trap: true
    facts: [patch-scan-install, patch-failed]
  - id: reference-architectures-331
    q: A company wants Systems Manager Patch Manager to patch EC2 fleets in several accounts and Regions only during approved windows. Can one maintenance window target all of them?
    a: No. A maintenance window targets one account-Region pair. Use a window for each pair, or use Quick Setup patch policies when the policy must support multiple pairs.
    facts: [maintenance-window, window-patch, window-scope]
  - id: reference-architectures-332
    q: New EC2 Auto Scaling instances need recurring Systems Manager configuration, software metadata collection, and patch-status reporting. Which features fit?
    a: Target State Manager associations to the managed nodes and schedule the desired configuration. Inventory collects node metadata, while Compliance reports current patch and association status.
    facts: [state-association, state-new-nodes, inventory-metadata, compliance-current, state-compliance]
  - id: reference-architectures-333
    q: A team needs Systems Manager to orchestrate a maintenance workflow and also run a one-time command on selected managed EC2 instances. Which features fit?
    a: Use an Automation runbook to orchestrate the workflow and Run Command with a command document targeted by instance IDs, tags, or a resource group.
    facts: [automation-runbook, command-target]
---
EC2 Image Builder provides a repeatable path from image recipes to tested AMIs and container images. Distribute AMI copies to destination accounts and Regions, and container images to ECR repositories in target Regions. Systems Manager covers the ongoing configuration, patching and operating tasks for managed instances.

### How it works

1. Define AMI and container recipes with components, and combine them with Image Builder infrastructure and distribution configurations.
2. Run Build and Test before Distribution. The pipeline distributes only after configured tests succeed.
3. Configure a destination distribution role for each account. For encrypted cross-account distribution, the source KMS key policy must grant destination access and the destination role needs an inline KMS policy.
4. Copy AMIs to the required accounts and Regions, and configure container distribution for the destination ECR repositories.
5. A new launch template applies to new instances; an instance refresh replaces group instances using an updated launch template. Enable optional rollback when automatic recovery is required.
6. Make each EC2 instance a Systems Manager managed node with SSM Agent, service connectivity and node permissions. Use Inventory and Compliance to review software metadata and current patch or association status.
7. Map Patch Groups to baselines and schedule Patch Manager operations in maintenance windows. Use State Manager associations for recurring desired configuration, Automation runbooks to orchestrate operations, and Run Command for targeted commands.

| Decision | Choose | When |
|---|---|---|
| Build a repeatable AMI and container release | Image Builder recipes, components and pipeline configurations | Images must be built and tested before delivery |
| Provide AMIs to other accounts and Regions | Distribution copies with destination roles; for encrypted cross-account distribution, source key policy access and an inline KMS policy on the destination role | A recipient needs its own copy or a Region-specific image |
| Replace existing EC2 Auto Scaling instances | Updated launch template and Auto Scaling instance refresh | Existing group instances must be replaced using an updated launch template |
| Patch only within approved windows | Patch Manager baseline and patch group, scheduled in a maintenance window | The patch set and execution time both need control |
| Maintain and operate managed nodes | State Manager, Inventory, Compliance, Automation and Run Command | Recurring configuration, reporting or targeted actions are needed |

### Exam cues

- If the question says create tested AMIs and container images, think EC2 Image Builder recipes, components and pipeline configurations, because the pipeline combines recipes with infrastructure and distribution configurations and runs its included stages in order.
- If the question says another account must modify an AMI, think distribution copy, because cross-account distribution delivers a copy the destination can launch or modify while launch sharing permits launching, not modifying.
- If the question says a new launch template applies to new instances but existing instances keep their original configuration, think instance refresh, because it replaces group instances using an updated launch template or instance configuration.
- If the question says patching must be limited to a maintenance period, think Patch Manager with a maintenance window and applicable baseline, because the window defines a schedule, duration, targets and registered tasks.
- If the question says an instance is absent from Systems Manager, think check SSM Agent, connectivity and EC2 node permissions, because a managed node needs the agent and service connectivity and EC2 permissions can come from an instance profile or Default Host Management Configuration.

### Remember

- Image Builder runs included stages in Build, Test, Distribution order; configured tests must pass before distribution.
- Encrypted cross-account AMI distribution requires destination access in the source key policy and an inline KMS policy on the destination role; the default AWS managed key cannot be shared across accounts.
- Auto rollback for an instance refresh is optional and disabled by default.
- Scan reports patch compliance; Install attempts to apply approved patches.
- One maintenance window targets one account-Region pair.

> **Trap:** A new launch template version does not replace existing instances. Start an instance refresh for the rollout.

> **Trap:** Enabling patch scanning does not install updates. Use the Install operation to apply approved patches.

> **Trap:** Instance refresh auto rollback is not active by default. Enable it and provide a supported prior configuration when rollback is required.
