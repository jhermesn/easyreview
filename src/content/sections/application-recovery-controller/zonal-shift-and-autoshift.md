---
title: Zonal shift, autoshift, and Regional failover
level: associate
order: 5
facts:
  - id: zonal-scope
    text: ARC zonal shift temporarily redirects a supported resource's traffic out of an impaired Availability Zone to healthy zones within its Region.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.html
  - id: zonal-opt-in
    text: Resources must be opted in before an operator can start an ARC zonal shift.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.html
  - id: load-balancers
    text: ARC supports zonal shift and autoshift for Application Load Balancers and Network Load Balancers with cross-zone balancing on or off.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.resource-types.html
  - id: spare-capacity
    text: Prescale the application so healthy zones can absorb traffic before starting a zonal shift.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.html
  - id: manual-expiration
    text: A manual zonal shift initially expires after a chosen interval from one minute to 72 hours, with extensions or cancellation available.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.html
  - id: auto-trigger
    text: Zonal autoshift lets AWS move traffic away from a zone when AWS telemetry indicates a potential impairment, without checking individual resource health.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-autoshift.html
  - id: practice-required
    text: Zonal autoshift requires weekly practice runs that test operation without a zone by shifting one resource's traffic for about 30 minutes.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-autoshift.html
  - id: no-scaling-wait
    text: Neither autoshifts nor practice runs wait for auto scaling to finish.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-autoshift.html
  - id: regional-routing
    text: ARC routing controls are switches linked to Route 53 health checks and DNS records to redirect traffic between application replicas in different Regions.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/routing-control.html
  - id: outcome-alarm
    text: "A practice run for zonal autoshift needs at least one outcome alarm, a CloudWatch alarm that detects harm to the application. If it fires, ARC ends the run with the outcome FAILED."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-autoshift.how-it-works.alarms.html
  - id: blocking-alarm
    text: "An optional blocking alarm stops ARC practice runs from starting, and ends a run in progress, while it is in the ALARM state."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-autoshift.how-it-works.alarms.html
cards:
  - id: application-recovery-controller-019
    q: One Availability Zone serving an Application Load Balancer is impaired. Which ARC action moves traffic to healthy zones in the same Region?
    a: Start a zonal shift for the opted-in resource after checking spare capacity. Set an expiration and extend or cancel it as needed.
    facts: [zonal-scope, zonal-opt-in, spare-capacity, manual-expiration, load-balancers]
  - id: application-recovery-controller-020
    q: A team wants AWS to move its load balancer traffic away from an impaired zone automatically. Which ARC feature fits?
    a: Zonal autoshift. AWS telemetry triggers it; required practice runs test operation without a zone.
    facts: [auto-trigger, practice-required, load-balancers]
  - id: application-recovery-controller-021
    q: Can an ARC zonal autoshift wait for an application's auto scaling to provide replacement capacity?
    a: No. Prescale capacity before enabling autoshifts or practice runs; they do not wait for scaling.
    trap: true
    facts: [no-scaling-wait, spare-capacity]
  - id: application-recovery-controller-022
    q: A disaster recovery procedure must switch application traffic to another Region. Which ARC capability fits?
    a: Routing controls linked to Route 53 health checks and DNS records. Zonal shift stays within a Region.
    facts: [regional-routing, zonal-scope]
  - id: application-recovery-controller-023
    q: How often does ARC zonal autoshift require practice runs, and how long do they shift traffic?
    a: Weekly, for about 30 minutes per tested resource.
    facts: [practice-required]
  - id: application-recovery-controller-032
    q: "ARC zonal autoshift practice runs must not start while another part of the system has an incident. Which alarm setting does this, and how is it different from the required one?"
    a: "A blocking alarm.\nThe required outcome alarm watches the application during the run and marks the run FAILED if the application suffers."
    facts: [outcome-alarm, blocking-alarm]
---
Amazon Application Recovery Controller (ARC) helps operators redirect application traffic during failures. Zonal recovery keeps traffic in the same Region; routing controls support failover to another Regional application replica, a deployment that can serve the same workload.

### How it works

1. Opt in the supported resource. Application Load Balancers and Network Load Balancers support zonal recovery with cross-zone balancing enabled or disabled.
2. Prescale capacity in healthy zones so they can serve the displaced traffic. Start a manual zonal shift with an expiration, and cancel or extend it as needed.
3. Enable zonal autoshift for AWS-triggered recovery and configure its required practice runs. AWS telemetry, measurements from AWS infrastructure, determines when to shift traffic. Autoshifts and practice runs do not wait for scaling.
4. For recovery across Regions, configure ARC routing controls with Route 53 health checks and DNS records. DNS resolves application names to addresses; changing control states redirects traffic between Regional replicas.

| Capability | Trigger | Recovery scope |
|---|---|---|
| Zonal shift | Operator | Other zones in the same Region |
| Zonal autoshift | AWS telemetry | Other zones in the same Region |
| Routing controls | Control state change | Application replicas across Regions |

### Exam cues

- If the question says move load balancer traffic away from an impaired zone, think zonal shift, because it keeps traffic in healthy zones within that Region.
- If the question says AWS should trigger zonal recovery, think zonal autoshift, because AWS telemetry drives the decision.
- If the question says fail over to an application replica in another Region, think routing controls, because they change Route 53 routing through health checks.

### Remember

- Manual shift expiration initially ranges from one minute to 72 hours.
- Autoshift requires weekly practice runs lasting about 30 minutes for a resource.
- Practice run alarms: outcome alarm required, blocking alarm optional.
- Preprovision capacity; autoshifts do not wait for auto scaling.

> **Trap:** A zonal shift cannot move traffic to another Region. Use routing controls for Regional failover.
