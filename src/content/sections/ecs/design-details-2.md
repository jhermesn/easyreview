---
title: ECS placement and port mappings
level: associate
order: 120
facts:
  - id: task-port-mappings
    text: "ECS task definitions specify port mappings in container definitions."
    source: https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PortMapping.html
  - id: placement-strategies
    text: "ECS EC2 placement uses binpack to minimize unused CPU or memory, spread to balance an attribute, or random to choose randomly."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html
  - id: placement-fields
    text: "ECS EC2 binpack specifies CPU or memory; spread can use an attribute such as instanceId or host; random uses no field."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html
  - id: placement-zone
    text: "ECS EC2 spread can use attribute:ecs.availability-zone to distribute tasks across Availability Zones."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html
  - id: placement-best-effort
    text: "ECS EC2 placement strategies are best effort; placement constraints are binding."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement.html
  - id: task-group
    text: "An ECS task group identifies related tasks."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-groups.html
  - id: placement-query
    text: "ECS cluster query language uses built-in or custom instance attributes to select container instances."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html
cards:
  - id: ecs-087
    q: "Where are container port mappings configured for an ECS task?"
    a: "In the container definitions of the task definition."
    facts: [task-port-mappings]
  - id: ecs-089
    q: "How do ECS EC2 binpack, spread, and random placement strategies select instances?"
    a: "Binpack minimizes unused CPU or memory. Spread balances by an attribute such as host. Random selects randomly."
    facts: [placement-strategies, placement-fields]
  - id: ecs-091
    q: "How can ECS EC2 tasks be spread across Availability Zones?"
    a: "Use the spread strategy with attribute:ecs.availability-zone. Placement is best effort."
    facts: [placement-zone, placement-best-effort]
  - id: ecs-092
    q: "How does an ECS task group differ from a cluster query language expression?"
    a: "A task group identifies related tasks. A cluster query expression selects container instances by attributes."
    facts: [task-group, placement-query]
---
ECS task definitions configure container port mappings, while EC2 placement strategies select container instances for tasks. A task group identifies related tasks; a cluster query selects instances by attributes.

### How it works

1. Define port mappings in the container definitions of the task definition.
2. Choose an EC2 placement strategy: `binpack` minimizes unused CPU or memory, `spread` balances an attribute, and `random` chooses randomly.
3. Set a field for `binpack` or `spread`. A spread field can be `instanceId`, `host`, or `attribute:ecs.availability-zone`; `random` uses no field.
4. Treat placement strategies as best effort. Placement constraints are binding.
5. Use task groups to identify related tasks. Use cluster query language expressions to select container instances by built-in or custom attributes.

### Exam cues

- If the question asks where to define container port mappings, think container definitions in the task definition, because that is where ECS specifies them.
- If the question asks to minimize unused CPU or memory on EC2 instances, think `binpack`, because that strategy packs tasks against the selected resource.
- If the question asks to balance EC2 tasks across Availability Zones, think `spread` with `attribute:ecs.availability-zone`, because spread uses the chosen attribute.
- If the question says placement must obey a binding rule, think placement constraint, because strategies are best effort.
- If the question asks how to select container instances by attributes, think cluster query language; a task group identifies related tasks.

### Remember

- `binpack` uses CPU or memory; `spread` uses an attribute; `random` needs no field.
- EC2 placement strategies are best effort, while placement constraints are binding.
- Task groups identify related tasks; cluster query expressions select instances.

> **Trap:** Do not treat a placement strategy as a binding rule. Constraints are binding; strategies are best effort.
