---
title: Target health and fail open
level: associate
order: 20
facts:
  - id: check-settings
    text: ALB health checks default to HTTP GET on the traffic port, with path / for HTTP target groups.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html#health-check-settings
  - id: fail-open
    text: If every registered target in an ALB target group is unhealthy across enabled zones, ALB
      routes to all of them regardless of health.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
  - id: health-defaults
    text: The default minimum healthy target count is 1 for both DNS failover and unhealthy-state
      routing; percentage thresholds are off by default.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes
  - id: health-order
    text: ALB DNS failover thresholds must be at least as high as routing failover thresholds; if both
      count and percentage are configured, either breach triggers the action.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-health
  - id: nlb-udp-check
    text: NLB active health checks for instance and IP targets support TCP, HTTP and HTTPS, with TCP as the default; for UDP and QUIC services, the checked endpoint should reflect the application's availability.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/target-group-health-checks.html#health-check-settings
  - id: success-codes
    text: An ALB target passes its health check only if the response code is in the target group's success codes, 200 by default.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
  - id: alb-check-protocols
    text: "Application Load Balancer target health checks support HTTP and HTTPS."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
  - id: target-health-counts
    text: ALB HealthyHostCount and UnHealthyHostCount count healthy and unhealthy targets for a load balancer and target group.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html#target-metric-table
  - id: instance-status-checks
    text: EC2 status checks report problems affecting individual instances and their underlying systems.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
cards:
  - id: elastic-load-balancing-111
    q: Which metrics should a team use to check an ALB target group's health instead of the status of an individual EC2 instance?
    a: Use HealthyHostCount and UnHealthyHostCount for the ALB and target group. EC2 status checks assess individual instances and their systems.
    facts: [target-health-counts, instance-status-checks]
  - id: elastic-load-balancing-005
    q: Every registered target in an ALB target group fails health checks across all enabled zones.
      Where does traffic go?
    a: To all registered targets regardless of health. ALB fails open, so health checks do not provide a
      fail-closed access control.
    facts:
      - fail-open
    trap: true
  - id: elastic-load-balancing-039
    q: An NLB routes UDP traffic to a service. How should the team make its health check detect UDP service failure?
    a: Use a TCP, HTTP or HTTPS health check endpoint that reports the UDP service's availability.
    facts:
      - nlb-udp-check
  - id: elastic-load-balancing-059
    q: ALB targets are unhealthy although the app answers the health check path with a 302 redirect. Why?
    a: The default success code is 200; add 302 to the success codes or point the check at a path that returns 200.
    trap: true
    facts: [success-codes]
  - id: elastic-load-balancing-083
    q: "Which protocols can an Application Load Balancer use for target health checks?"
    a: "HTTP and HTTPS."
    facts: [alb-check-protocols]
  - id: elastic-load-balancing-098
    q: "Which active health check protocols can a Network Load Balancer use for instance or IP targets, and which is the default?"
    a: "TCP, HTTP and HTTPS; TCP is the default. For UDP or QUIC services, make the checked endpoint reflect the actual service availability."
    facts: [nlb-udp-check]
---
An ALB health check evaluates a target's response. Health thresholds decide when to avoid a target or change routing when too little healthy capacity remains.

### How it works

1. Configure the health check protocol, port, path, and thresholds for the target group. The defaults are HTTP GET on the traffic port and path `/` for HTTP target groups.
2. The response code must match the configured success codes, which default to 200.
3. Set minimum healthy counts or percentages for the actions below.

   | Action or measurement | Meaning |
   |---|---|
   | DNS failover | Stop advertising the affected zone node as healthy in DNS, the system that maps names to addresses |
   | Routing failover | Try all targets available to the node, including unhealthy ones |

4. If all registered targets are unhealthy across enabled zones, ALB fails open: it continues sending requests to them regardless of health.
5. NLB active checks for instance and IP targets support TCP, HTTP and HTTPS; TCP is the default. For UDP and QUIC services, make the check endpoint reflect the actual service's health.
6. Register NLB targets in a peered VPC by IP address. Check that security groups and network ACLs allow listener traffic and health checks.

### Exam cues

- If the question says compare EC2 instance status with ALB target health, think instance checks and target group metrics, because they cover different scopes.
- If the question says an NLB cannot reach a target in a peered VPC, think IP target registration and network rules, because instance ID registration does not cover that VPC.
- If the question says every registered target failed health checks, think fail open, because ALB still tries the targets.
- If the question says remove a zone from DNS before capacity is exhausted, think DNS failover thresholds, because they control the health of the zone node in DNS.
- If the question says lower the healthy target threshold for trying all targets, think routing failover, because it broadens target selection below that threshold.
- If an NLB UDP service fails while its health endpoint still succeeds, make that endpoint report the UDP service state.

### Remember

- Application Load Balancer health checks support HTTP and HTTPS.
- NLB instance and IP target health checks support TCP, HTTP and HTTPS; TCP is the default.
- Default healthy count threshold: 1 for both failover actions; percentage thresholds default to off.
- DNS failover thresholds must be greater than or equal to routing failover thresholds.
- When count and percentage thresholds are both set, either breach triggers that action.

> **Trap:** Health checks are not a security boundary that blocks all access to unhealthy targets. ALB can fail open.
