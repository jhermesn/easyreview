---
title: ECS task definitions, revisions, and zone rebalancing
level: associate
order: 130
facts:
  - id: container-port-access
    text: "Container definition portMappings expose application ports for access through ECS task networking."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#container_definition_portmappings
  - id: ecs-model-settings
    text: Task definitions contain container definitions with image and optional port mapping settings, alongside task CPU, memory, networking, logging, volumes, and IAM roles.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#container_definitions
  - id: task-compatibility
    text: "The task definition requiresCompatibilities field asks ECS to validate the definition against the requirements of the specified capacity."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#requires_compatibilities
  - id: capacity-selection
    text: "An ECS service uses either launchType or capacityProviderStrategy, not both; when neither is supplied, it uses the cluster default capacity provider strategy."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html#sd-capacityproviderstrategy
  - id: definition-revisions
    text: "Registering a task definition in an existing family gives it the next revision number."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#family
  - id: service-revision
    text: "An ECS service taskDefinition can identify a family and revision or a full ARN; omitting the revision selects the latest ACTIVE revision."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html#sd-taskdefinition
  - id: zone-rebalancing
    text: "With Availability Zone rebalancing, ECS starts tasks in underrepresented zones and waits for them to be healthy and running before stopping tasks in overrepresented zones."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-rebalancing.html
  - id: zone-rebalancing-eligibility
    text: "ECS Availability Zone rebalancing requires a REPLICA service with no placement strategy or Availability Zone spread first; it does not support maximumPercent of 100."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-rebalancing.html#service-rebalancing-configurations
  - id: alb-zonal-shift
    text: "For ECS services behind an ALB, a zonal shift on the load balancer stops traffic to tasks in that zone while they keep running; changing the service subnets stops new tasks there."
    source: https://aws.amazon.com/blogs/architecture/running-multi-day-az-evacuation-drills-with-arc-zonal-shift/
cards:
  - id: ecs-099
    q: "An Amazon ECS application listens inside a container. Where should its reachable application port be declared?"
    a: "Set portMappings in that container definition within the task definition."
    facts: [container-port-access, ecs-model-settings]
  - id: ecs-102
    q: "Does requiresCompatibilities in an Amazon ECS task definition select a service capacity provider?"
    a: "No. It validates task definition compatibility. Select capacity for the service with launchType or capacityProviderStrategy."
    facts: [task-compatibility, capacity-selection]
  - id: ecs-103
    q: "How can an Amazon ECS service deploy a specific version of a task configuration?"
    a: "Register a task definition revision and set the service taskDefinition to that family:revision or its full ARN."
    facts: [definition-revisions, service-revision]
  - id: ecs-115
    q: "An Amazon ECS REPLICA service has uneven task counts across Availability Zones after recovery. How can ECS restore balance without stopping healthy capacity first?"
    a: "Use Availability Zone rebalancing. ECS starts tasks in underrepresented zones, waits for them to be healthy and running, then stops excess tasks elsewhere."
    facts: [zone-rebalancing]
  - id: ecs-116
    q: "An Amazon ECS REPLICA service uses maximumPercent 100 and cannot rebalance across Availability Zones. Which setting blocks it?"
    a: "maximumPercent 100 prevents Availability Zone rebalancing. The feature also requires no placement strategy or Availability Zone spread as the first strategy."
    facts: [zone-rebalancing-eligibility]
  - id: ecs-147
    q: "An Amazon ECS service with binpack as its first placement strategy stays uneven across Availability Zones after a zone recovers. Why does Availability Zone rebalancing not fix it?"
    a: "The service is not eligible. Availability Zone spread must be the first strategy, or there must be none."
    facts: [zone-rebalancing-eligibility]
  - id: ecs-148
    q: "A zonal shift on the Application Load Balancer of an Amazon ECS service stopped traffic to one Availability Zone, but tasks still run there. Is the shift failing?"
    a: "No. A load balancer shift moves traffic only.\nChange the service subnets to stop new tasks in that zone."
    trap: true
    facts: [alb-zonal-shift]
---
Task definitions describe containers, ports, and resources, while the service decides which revision runs and on what capacity. Availability Zone rebalancing keeps a replica service spread out after zones drift apart.

### How it works

1. Each container definition in a task definition can declare `portMappings`, which expose the application ports through task networking. The task definition also holds image, CPU, memory, networking, logging, volumes, and IAM roles.
2. `requiresCompatibilities` only asks ECS to validate the task definition against the named capacity. It does not pick capacity for a service.
3. A service picks capacity with either `launchType` or `capacityProviderStrategy`, never both. With neither, it falls back to the cluster default capacity provider strategy.
4. Registering a task definition again in the same family creates the next revision. A service can point at `family:revision` or a full ARN; a family name alone resolves to the latest ACTIVE revision.
5. Availability Zone rebalancing launches tasks in underrepresented zones, waits until they are healthy and running, and only then stops tasks in overrepresented zones. It needs a REPLICA service, no placement strategy or an Availability Zone spread as the first strategy, and a `maximumPercent` other than 100.
6. To take a zone out of use, start a zonal shift on the load balancer. Traffic to its tasks stops, but the tasks keep running until you also change the service subnets.

### Exam cues

- If the question asks where an application port is declared, think `portMappings` in the container definition, because the task definition carries container settings.
- If the question treats `requiresCompatibilities` as a capacity choice, reject it, because it only validates the definition.
- If the question pins a service to a specific version of its configuration, think a task definition revision referenced by `family:revision` or ARN.
- If the question says tasks are unevenly spread across zones and capacity must not drop first, think Availability Zone rebalancing.
- If rebalancing never happens, check `maximumPercent`, the placement strategy, and the scheduling strategy.

### Remember

- `launchType` and `capacityProviderStrategy` are mutually exclusive on a service.
- A family name without a revision means the latest ACTIVE revision.
- Rebalancing starts new tasks before it stops old ones.
- A zonal shift on the load balancer moves traffic, not tasks.

> **Trap:** `maximumPercent` of 100 leaves no room to start extra tasks, so Availability Zone rebalancing does not run.
