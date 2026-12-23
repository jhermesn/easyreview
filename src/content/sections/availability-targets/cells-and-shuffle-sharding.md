---
title: Cells and shuffle sharding
level: professional
order: 50
facts:
  - id: cell
    text: A cell-based architecture runs multiple independent instances of a workload. Each cell shares no state with the others and handles a subset of requests, so a failure or bad deployment stays in one cell.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/what-is-a-cell-based-architecture.html#what-is-a-cell-based-architecture
  - id: parts
    text: A thin cell router uses a partition key, such as customer ID, to send requests to a cell behind a single endpoint. A control plane provisions cells and migrates customers between them.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/what-is-a-cell-based-architecture.html#a-workload-with-cell-based-architecture
  - id: router-simple
    text: The router is shared by all cells, so it should stay simple and scalable, with little business logic, and keep serving other cells when one is unreachable.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/cell-routing.html#cell-routing
  - id: dns-router
    text: Route 53 can act as the router by giving each tenant its own DNS record that points at the assigned cell.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/using-amazon-route-53.html#using-amazon-route-53
  - id: no-cross
    text: Cells should have no cross-cell calls and no shared resources such as databases or buckets. Separate AWS accounts are encouraged.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/cell-design.html#cell-design
  - id: fixed-size
    text: Cells have a fixed maximum size that can be tested to its limits, and the workload grows by adding cells.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/why-to-use-a-cell-based-architecture.html#scale-out-over-scale-up
  - id: waves
    text: Deploy in waves, a cell or set of cells at a time, and roll back on signs of failure. The first cell can act as a canary.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/why-to-use-a-cell-based-architecture.html#more-control-over-the-impact-of-deployments-and-rollbacks
  - id: data-plane
    text: In a statically stable design, routing and cells keep working when the control plane that manages cells is impaired.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/control-plane-and-data-plane.html#control-plane-and-data-plane
  - id: costs
    text: Cells add architectural complexity, higher infrastructure cost, a routing layer and specialized tools to operate the replicas.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/when-to-use-a-cell-based-architecture.html#when-to-use-a-cell-based-architecture
  - id: cell-observability
    text: The observability stack must be cell-aware, showing each cell on its own and which cell each request goes to.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/cell-observability.html#cell-observability
  - id: shuffle
    text: Shuffle sharding gives each customer a small random set of workers. Sets can overlap partly, but two customers rarely share all of them.
    source: https://aws.amazon.com/blogs/architecture/shuffle-sharding-massive-and-magical-fault-isolation/
  - id: shuffle-retry
    text: Shuffle sharding depends on fault-tolerant clients that retry the other endpoints of their shard until one succeeds.
    source: https://aws.amazon.com/blogs/architecture/shuffle-sharding-massive-and-magical-fault-isolation/
diagrams:
  - id: cell-router-cells
    title: A router sends each customer to one independent cell
    width: 800
    height: 420
    nodes:
      - { id: client, label: Clients, x: 30, y: 167, w: 140, h: 72, tone: user, icon: res-client }
      - { id: router, label: Cell router, sub: partition key, x: 280, y: 160, w: 160, h: 86, tone: network, icon: api-gateway }
      - { id: c1, label: Cell 1, sub: full workload, x: 590, y: 30, w: 180, h: 86, tone: compute, icon: res-ec2-instance }
      - { id: c2, label: Cell 2, sub: full workload, x: 590, y: 167, w: 180, h: 86, tone: compute, icon: res-ec2-instance }
      - { id: c3, label: Cell 3, sub: full workload, x: 590, y: 304, w: 180, h: 86, tone: compute, icon: res-ec2-instance }
    edges:
      - { from: client, to: router, step: 1 }
      - { from: router, to: c1, step: 2 }
      - { from: router, to: c2, step: 3 }
      - { from: router, to: c3, step: 4, dashed: true }
    steps:
      - "Clients call one endpoint."
      - "The router reads the partition key and picks the assigned cell."
      - "Another key goes to another cell, which shares no state with the first."
      - "A failure in one cell affects only the customers assigned to it."
    facts: [cell, parts]
cards:
  - id: availability-targets-026
    q: A SaaS service wants a bad deployment or a poisonous request to affect only a fraction of customers. What architecture contains it?
    a: "A **cell-based architecture**: independent copies of the workload, each serving some customers.\nA failure in one cell leaves the others unaffected."
    facts: [cell]
  - id: availability-targets-027
    q: Two cells of an application on AWS share one database to simplify reporting. What is lost?
    a: "**Fault isolation**. A problem in the shared database reaches both cells.\nCells should not share databases or call each other."
    trap: true
    facts: [no-cross, cell]
  - id: availability-targets-028
    q: A cell-based service needs a routing layer in front of its cells. Should business rules such as billing checks live there?
    a: "No. Keep the router **as simple as possible**.\nIt is shared by all cells, so a fault in it affects them all."
    trap: true
    facts: [router-simple]
  - id: availability-targets-029
    q: A cell-based SaaS application on AWS wants routing by DNS alone, with no proxy in the request path. How can Amazon Route 53 do it?
    a: "Give each tenant its **own DNS record** pointing at its assigned cell.\nMoving a tenant means changing that record."
    facts: [dns-router]
  - id: availability-targets-030
    q: A cell in a cell-based architecture on AWS is near its tested capacity. What is the intended way to grow?
    a: "**Add cells**, not a bigger cell.\nA capped size keeps behavior known and testable."
    facts: [fixed-size]
  - id: availability-targets-031
    q: A release must reach many cells of a service with the least exposure if it is broken. How should the pipeline roll it out?
    a: "In **waves**, starting with a canary cell, rolling back on failure.\nOnly customers in the deployed cells are exposed."
    facts: [waves]
  - id: availability-targets-032
    q: A shared worker fleet behind a multi-tenant service fails for every customer when one sends poisonous requests. What limits this without a fleet per customer?
    a: "**Shuffle sharding**: each customer gets a random few workers, with client retries.\nOthers rarely share all of them, so some worker of theirs still answers."
    facts: [shuffle, shuffle-retry]
  - id: availability-targets-033
    q: A service adopts shuffle sharding, but its clients call one worker and give up on error. Does it get the isolation benefit?
    a: "Not fully. Clients must **retry the other workers** in their shard.\nWithout that, a customer sharing one bad worker still fails."
    trap: true
    facts: [shuffle-retry]
  - id: availability-targets-034
    q: When is a cell-based architecture a poor choice for a workload on AWS?
    a: "When the workload does not justify the **complexity and cost**.\nIt needs extra infrastructure, a router and cell-aware tools."
    facts: [costs, cell-observability]
---
One large shared system fails for everyone at once. Cells split it into independent copies, and shuffle sharding spreads customers across workers so that problems rarely overlap. A simple model: a ship with watertight compartments.

### How it works

1. Choose a partition key that fits the workload, such as customer ID.
2. Deploy each cell as a complete copy of the workload with a capped size.
3. A thin router maps the key to its cell.
4. A control plane adds cells and moves customers.
5. Release changes cell by cell and watch each cell separately.

| Technique | Splits | Contains |
|---|---|---|
| Cells | The whole stack and its data | Failures and bad releases within one cell |
| Shuffle sharding | Workers within a fleet | A noisy or poisonous customer to its own shard |

### Exam cues

- If the question says limit the blast radius of a deployment, think cells with waved deployments, because only some customers see the change.
- If the question says one customer's bad requests take down a shared fleet, think shuffle sharding, because shards rarely fully overlap.
- If the question says the router must survive a control plane problem, think static stability, because routing keeps working with what it has.

### Remember

- Cells share no state and make no cross-cell calls.
- Scale by adding cells.
- The router is the shared piece, so keep it thin.

> **Trap:** Shuffle sharding without client retries does not deliver its isolation: a customer must try the other workers of its shard.
