---
title: Load balancer configuration and diagnostics
level: professional
order: 70
facts:
  - id: incompatible
    text: ALB target stickiness and Lambda targets are not supported when target group cross-zone
      balancing is disabled.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#modify-cross-zone
  - id: slow-existing
    text: ALB slow start does not apply to already healthy targets when enabled, or to the first batch
      registered together in an empty target group.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#slow-start-mode
  - id: slow-baseline
    text: A newly registered ALB target enters slow start only when another healthy target is outside
      slow start.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#slow-start-mode
  - id: algorithms
    text: ALB defaults to round robin; least outstanding requests selects targets with the least
      in-progress work, and weighted random is another algorithm.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#modify-routing-algorithm
  - id: algorithm-limits
    text: ALB slow start cannot use least outstanding requests or weighted random; weighted random also
      cannot use sticky sessions.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#modify-routing-algorithm
  - id: lambda-permission
    text: An ALB Lambda target needs a function resource policy granting elasticloadbalancing.amazonaws.com
      lambda:InvokeFunction; AWS recommends restricting it with aws:SourceArn and aws:SourceAccount.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html#prepare-lambda-function
  - id: nlb-quic-security
    text: NLB QUIC and TCP_QUIC listeners require an IPv4 NLB without security groups, cannot coexist with UDP or TCP_UDP listeners, and are limited to one such listener per NLB.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-listener.html#listener-prereqs
  - id: nlb-ip-routing
    text: NLB listener rules require dualstack and match the source IP address type, IPv4 or IPv6, rather than the CIDR ranges supported by ALB source-ip conditions.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html#listener-rules
  - id: check-timing
    text: For ALB instance and IP targets, the default health check interval is 30 seconds and the
      timeout is 5 seconds.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html#health-check-settings
  - id: thresholds
    text: ALB defaults are two consecutive failures to mark a target unhealthy and five consecutive
      successes to recover an unhealthy target.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html#health-check-settings
  - id: checks
    text: ALB health checks periodically test registered targets; targets must pass an initial health
      check before receiving normal traffic.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
  - id: health-counts
    text: Deregistering an ALB target reduces HealthyHostCount but does not increase UnHealthyHostCount.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html#health-check-settings
  - id: health-host
    text: An ALB health check Host header contains the target private IP address and, for a nondefault
      port, the health check port; virtual hosts may need a default configuration.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html#target-not-inservice
  - id: nlb-https-tls
    text: NLB HTTPS health checks fail against targets that support only TLS 1.3; targets must also
      support an earlier version such as TLS 1.2.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/target-group-health-checks.html#target-group-health-checks
  - id: connections
    text: TargetConnectionErrorCount counts failed connections between ALB and targets and excludes
      failed health check connections.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html#target-metric-table
  - id: latency
    text: TargetResponseTime measures seconds from ALB sending a request until the target starts sending
      response headers.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html#target-metric-table
  - id: log-bucket
    text: An ALB access log bucket must be in the same Region as the load balancer and use SSE-S3
      as its only supported server-side encryption option.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/enable-access-logging.html#access-log-create-bucket
  - id: log-policy
    text: The ALB access log bucket policy must allow s3:PutObject to the log delivery service principal
      on the log path containing the load balancer account ID.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/enable-access-logging.html#bucket-policy-logdelivery
  - id: logs
    text: ALB access logs are optional and disabled by default; enabling them stores compressed request
      logs in a specified S3 bucket.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html
  - id: log-details
    text: ALB access logs include client addresses, request paths, latencies, and responses;
      target_status_code records a target response only if a connection was established and the
      target sent a response.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html#access-log-entry-format
  - id: client-keepalive
    text: ALB HTTP client keepalive defaults to 3600 seconds; existing connections retain their original
      value when the setting changes, and a lower duration can help clients reconnect after a zonal shift.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html#http-client-keep-alive-duration
  - id: cookie-renewal
    text: "ALB renews the expiry of its stickiness cookies after every request. Once the cookie expires, the session is no longer sticky."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html
  - id: sticky-failure
    text: If the ALB duration-based cookie refers to an unhealthy or deregistered target, the load
      balancer selects a new target and updates the cookie.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#duration-based-stickiness
cards:
  - id: elastic-load-balancing-024
    q: Can an ALB target group combine disabled cross-zone balancing with sticky sessions or Lambda
      targets?
    a: No. Neither target stickiness nor Lambda targets is supported with cross-zone balancing disabled.
    facts:
      - incompatible
    trap: true
  - id: elastic-load-balancing-025
    q: A team enables ALB slow start before registering the first batch into an empty target group. Will
      that batch ramp traffic?
    a: No. The first batch registered together in an empty target group does not enter slow start. A new
      target needs another healthy target outside slow start.
    facts:
      - slow-existing
      - slow-baseline
    trap: true
  - id: elastic-load-balancing-026
    q: An ALB target group uses least outstanding requests, but new targets need slow start. What must
      change?
    a: Use a compatible algorithm such as the default round robin. Slow start cannot run with least
      outstanding requests or weighted random.
    facts:
      - algorithms
      - algorithm-limits
  - id: elastic-load-balancing-041
    q: An Application Load Balancer must invoke an AWS Lambda function registered through the CLI. What permission is required?
    a: Grant the ELB service principal lambda:InvokeFunction in the function resource policy, restricted to the target group and account.
    facts:
      - lambda-permission
  - id: elastic-load-balancing-048
    q: A team wants an NLB with a QUIC listener and an attached security group. Is that supported?
    a: No. QUIC and TCP_QUIC listeners require an IPv4 NLB without security groups and cannot coexist with UDP or TCP_UDP listeners.
    trap: true
    facts: [nlb-quic-security]
  - id: elastic-load-balancing-055
    q: Can an NLB listener rule match a specific client CIDR range like an ALB source-ip condition?
    a: No. NLB listener rules match the source IP address type, IPv4 or IPv6, on a dualstack NLB.
    trap: true
    facts: [nlb-ip-routing]
  - id: elastic-load-balancing-021
    q: What are the default ALB health check timings and failure thresholds for instance or IP targets?
    a: 30-second interval, 5-second timeout, two consecutive failures to become unhealthy, and five
      consecutive successes to recover. Initial registration needs one successful check.
    facts:
      - check-timing
      - thresholds
      - checks
  - id: elastic-load-balancing-022
    q: Does deregistering an ALB target increase UnHealthyHostCount?
    a: No. It reduces HealthyHostCount without increasing UnHealthyHostCount.
    facts:
      - health-counts
    trap: true
  - id: elastic-load-balancing-038
    q: An Application Load Balancer health check fails against a web server that responds only to its public domain name. What should the team check?
    a: Configure a virtual host or default response for the health check Host header, which uses the target private IP and a nondefault health check port.
    facts:
      - health-host
  - id: elastic-load-balancing-040
    q: An NLB target supports only TLS 1.3 and fails HTTPS health checks. What must change?
    a: Enable an earlier TLS version such as TLS 1.2 on the target for the health checks.
    facts:
      - nlb-https-tls
  - id: elastic-load-balancing-030
    q: When does an Application Load Balancer access log record a target response in target_status_code?
    a: When a connection was established and the target sent a response.
    facts:
      - log-details
  - id: elastic-load-balancing-031
    q: "An Application Load Balancer reports target connection errors. Do failed health check connections contribute to TargetConnectionErrorCount?"
    a: "No. TargetConnectionErrorCount excludes failed health check connections."
    facts:
      - connections
    trap: true
  - id: elastic-load-balancing-032
    q: Which ALB metric measures time until a target begins sending response headers?
    a: TargetResponseTime, measured in seconds after the request leaves ALB.
    facts:
      - latency
  - id: elastic-load-balancing-035
    q: An Application Load Balancer must deliver access logs to an Amazon S3 bucket in another account. What bucket configuration is required?
    a: Use a bucket in the same Region with SSE-S3 and allow the ELB log delivery principal s3:PutObject on the account-specific log path.
    facts:
      - log-bucket
      - log-policy
  - id: elastic-load-balancing-036
    q: "An operator needs request paths and target response codes to investigate Application Load Balancer errors. What must be enabled?"
    a: "Enable ALB access logs and specify an S3 bucket. Logging is disabled by default."
    facts:
      - logs
      - log-details
  - id: elastic-load-balancing-037
    q: After an Amazon Application Recovery Controller zonal shift, existing Application Load Balancer clients keep using connections to the impaired zone. What can reduce this delay?
    a: Set a lower HTTP client keepalive duration for new connections. Existing connections retain the value assigned when they connected.
    facts:
      - client-keepalive
  - id: elastic-load-balancing-150
    q: "An Application Load Balancer uses duration-based stickiness of 1 hour. A user is active for 3 hours without a long pause. Does the session change target after the first hour?"
    a: "No. ALB renews the cookie expiry after every request.\nStickiness ends after an hour without requests, or if the target becomes unhealthy."
    trap: true
    facts: [cookie-renewal, sticky-failure]
revised:
  - date: 2026-11-23
    note: The card now covers when a target response appears in an access log.
    cards: [elastic-load-balancing-030]
---
Application Load Balancer (ALB) and Network Load Balancer (NLB) settings have compatibility rules that affect routing and health checks. Check those rules when a target does not receive traffic or a listener cannot be configured.

### How it works

1. For an ALB target group, choose a routing algorithm. Round robin is the default; least outstanding requests chooses the target with the least work in progress.
2. With slow start, already healthy targets and the first batch registered together in an empty target group do not enter slow start.
3. Check cross-zone compatibility: disabling it on an ALB target group does not support target stickiness or Lambda targets. For a Lambda target, the function resource policy must grant `elasticloadbalancing.amazonaws.com` the `lambda:InvokeFunction` action. AWS recommends restricting it with `aws:SourceArn` and `aws:SourceAccount`.
4. Check NLB listener prerequisites. QUIC and TCP_QUIC require an IPv4 NLB without security groups. They cannot coexist with UDP or TCP_UDP listeners, and only one QUIC or TCP_QUIC listener is allowed per NLB. On a dualstack NLB, listener rules match the source address type rather than a specific CIDR range.
5. Check the target's health check settings and response. The ALB health check Host header uses the target's private IP and includes the health check port when it is nondefault, so a default virtual host may be needed. NLB HTTPS checks against a target supporting only TLS 1.3 fail; the target must also support an earlier version, such as TLS 1.2.

### Exam cues

- If the question says a new ALB target needs slow start with least outstanding requests, think round robin, because the default algorithm is compatible with slow start.
- If the question says an ALB cannot invoke a Lambda target, check its function resource policy, because ELB needs permission to invoke it.
- If the question says an NLB rule must distinguish IPv4 from IPv6 clients, think a dualstack NLB listener rule, because it matches the source address type.
- If the question says an ALB health check fails on a name-based virtual host, check the Host header, because it contains the target private IP rather than the public domain name.
- If the question says an NLB HTTPS check fails against a TLS 1.3-only target, enable an earlier TLS version on the target, because the check requires it.
- If the question says an active user stays on one target longer than the stickiness duration, think cookie renewal, because ALB renews the expiry after every request.

### Remember

- ALB instance and IP target health checks default to a 30-second interval and a 5-second timeout.
- ALB defaults to two consecutive failures to mark a target unhealthy and five consecutive successes to recover; initial registration needs one successful check.
- Deregistration reduces `HealthyHostCount` without increasing `UnHealthyHostCount`.
- An NLB allows one QUIC or TCP_QUIC listener, with no security groups or UDP or TCP_UDP listeners.
- `TargetConnectionErrorCount` excludes health check connections; `TargetResponseTime` is seconds to the first response header.
- ALB access logs need a same-Region S3 bucket with SSE-S3 and a policy granting the log delivery principal `s3:PutObject`.
- Client keepalive (default 3600 seconds) limits persistent connections; lowering it helps clients leave a zone after a zonal shift.
- ALB stickiness ends when the cookie expires without requests. An unhealthy or deregistered target makes ALB choose another one.

> **Trap:** Enabling slow start does not make the first batch registered together in an empty ALB target group ramp up. A new target needs another healthy target outside slow start.
