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
  - id: health-check-metric-alarm
    text: "Route 53 shows health check status as a metric where 1 means healthy and 0 means unhealthy; an SNS notification for an unhealthy check comes from a CloudWatch alarm on that metric."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/monitoring-health-checks.html
  - id: health-check-path
    text: "An HTTP or HTTPS Route 53 health check requests a configured path, such as a health page, and treats a 2xx or 3xx response as healthy."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
cards:
  - id: route53-102
    q: "What response timing does an Amazon Route 53 HTTP endpoint health check require?"
    a: "Connect within four seconds, then return a 2xx or 3xx status within two more seconds."
    facts: [http-connect, http-response]
  - id: route53-103
    q: "An operations team wants an email when an Amazon Route 53 health check becomes unhealthy. What should it configure?"
    a: "A CloudWatch alarm on the health check status metric (1 healthy, 0 unhealthy) that notifies an SNS topic with an email subscription."
    facts: [health-check-metric-alarm]
  - id: route53-104
    q: "An Amazon Route 53 HTTP health check must test the application, not only the web server root page. What should the operator set?"
    a: "The health check path, pointing at a page that returns 2xx or 3xx only when the application is healthy."
    facts: [health-check-path]
---
Amazon Route 53 HTTP and HTTPS endpoint health checks require a timely connection and a successful response. A slow connection or response can fail these checks.

### How it works

1. Establish the TCP connection within four seconds.
2. Return an HTTP 2xx or 3xx status within two seconds of connecting.

### Exam cues

- If the question says an HTTP endpoint responds successfully but fails a Route 53 health check, think connection and response deadlines, because the check needs both timely connection establishment and a timely 2xx or 3xx status.
- If the question says notify when a Route 53 health check fails, think a CloudWatch alarm on the health check status metric with an SNS topic.
- If the question says a health check must test the application, think a custom health check path, because Route 53 requests that path and expects 2xx or 3xx.

### Remember

- HTTP and HTTPS connection deadline: four seconds.
- Response deadline: two seconds after connecting, with a 2xx or 3xx status.

> **Trap:** A successful HTTP status does not pass the check if the connection or response misses its deadline.
