---
title: Route 53 operations and troubleshooting
level: associate
order: 120
facts:
  - id: http-connect
    text: "An HTTP or HTTPS Route 53 endpoint health check must establish a TCP connection within four seconds."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html#dns-failover-determining-health-of-endpoints-monitor-endpoint
  - id: http-response
    text: "An HTTP or HTTPS Route 53 endpoint health check requires a 2xx or 3xx response within two seconds of connecting."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html#dns-failover-determining-health-of-endpoints-monitor-endpoint
cards:
  - id: route53-102
    q: "What response timing does an Amazon Route 53 HTTP endpoint health check require?"
    a: "Connect within four seconds, then return a 2xx or 3xx status within two more seconds."
    facts: [http-connect, http-response]
---
Amazon Route 53 HTTP and HTTPS endpoint health checks require a timely connection and a successful response. A slow connection or response can fail these checks.

### How it works

1. Establish the TCP connection within four seconds.
2. Return an HTTP 2xx or 3xx status within two seconds of connecting.

### Exam cues

- If the question says an HTTP endpoint responds successfully but fails a Route 53 health check, think connection and response deadlines, because the check needs both timely connection establishment and a timely 2xx or 3xx status.

### Remember

- HTTP and HTTPS connection deadline: four seconds.
- Response deadline: two seconds after connecting, with a 2xx or 3xx status.

> **Trap:** A successful HTTP status does not pass the check if the connection or response misses its deadline.
