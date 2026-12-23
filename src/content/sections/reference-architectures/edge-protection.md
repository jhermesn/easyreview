---
title: Edge protection
level: professional
order: 90
facts:
  - id: dns
    text: "Route 53 points a domain at a CloudFront distribution with an alias record, an A record plus an AAAA record when IPv6 is enabled."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html#routing-to-cloudfront-distribution-config
  - id: waf
    text: "The AWS WAF web application firewall monitors HTTP(S) requests sent to supported resources, including API Gateway REST APIs and CloudFront distributions. It allows or blocks requests according to rules."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html#waf-chapter
  - id: geo
    text: "An AWS WAF geo match statement matches web requests by country of origin and labels them with country and region; acting on a region takes a second rule that matches those labels."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html
  - id: managed
    text: "The WAF core rule set AWSManagedRulesCommonRuleSet includes protections against common web vulnerabilities, including cross-site scripting request patterns."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-baseline.html#aws-managed-rule-groups-baseline-crs
  - id: vendor
    text: "AWS WAF rule groups can be your own, managed by AWS Managed Rules, managed by AWS Marketplace sellers, or owned by services such as Firewall Manager and Shield Advanced."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-groups.html
  - id: rate
    text: "A rate-based rule counts request groupings over an evaluation window and applies its action to requests above the configured limit."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-high-level-settings.html
  - id: approx
    text: "WAF rate limiting is approximate and can react after a delay; it does not guarantee an exact request quota."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-caveats.html
  - id: testing
    text: "Test and tune WAF protections in staging, then Count mode on production traffic before enforcement."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing.html
  - id: challenge
    text: "CAPTCHA and Challenge continue evaluation when a valid token is present; otherwise they terminate evaluation and request a puzzle or background challenge."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html
  - id: logs
    text: "WAF request logs can be sent to CloudWatch Logs, an S3 bucket or a Data Firehose delivery stream."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging.html
  - id: shield
    text: "Shield Advanced needs a subscription in each account you want to protect, and then protection on each resource, added directly or through a Firewall Manager Shield Advanced policy."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/enable-ddos-prem.html#enable-ddos-prem
  - id: groups
    text: "Protection groups combine protected resources for group-level detection and mitigation; a resource can belong to multiple groups."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html
  - id: metric
    text: "Shield Advanced reports a DDoSDetected CloudWatch metric for each protected resource. AWS suggests an alarm when it is nonzero, which calls for a closer look but does not prove an attack."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/shield-metrics.html#shield-metrics
  - id: health
    text: "A Route 53 health check reports whether a resource meets configured health criteria and can inform Shield Advanced detection."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html
  - id: proactive
    text: "Proactive engagement uses an associated Route 53 health check to assess impact during an event detected by Shield Advanced and contact the customer."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-proactive-engagement.html
  - id: srt
    text: "The SRT can analyze WAF logs and, with customer approval during engagement, change a web ACL to block identified attacks."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-support.html
  - id: support
    text: "SRT services require Business Support or Enterprise Support in addition to Shield Advanced."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-support.html
  - id: oac
    text: "The read-only OAC bucket policy grants s3:GetObject on the bucket objects."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-permission-to-access-s3
  - id: sign
    text: "OAC signs origin requests using Signature Version 4 (sigv4)."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#create-oac-s3
  - id: website
    text: "An S3 website endpoint is a custom origin and supports neither OAC nor OAI."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-prerequisites-s3
  - id: prefix
    text: "The CloudFront managed prefix list holds the IP ranges of all CloudFront origin-facing servers; a security group that allows it and has no other inbound rules keeps non-CloudFront traffic away from an origin such as an ALB."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/LocationsOfEdgeServers.html#managed-prefix-list
  - id: failover
    text: "An origin group contains a primary and a secondary origin and must be selected by a cache behavior."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html#concept_origin_groups.creating
  - id: methods
    text: "Origin failover supports only GET, HEAD and OPTIONS, not POST or PUT."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html#high_availability_origin_failover
  - id: timeout
    text: "Failure to connect to the primary triggers failover when 503 is selected."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html#high_availability_origin_failover
  - id: headers
    text: "A CloudFront response headers policy adds or removes HTTP headers in responses to viewers."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html
  - id: config
    text: "AWS Config must be enabled in each member account including the administrator account and in each Region with resources to protect."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/enable-config.html#enable-config
  - id: alb-header
    text: "CloudFront can add a secret custom origin header and an ALB listener can forward only requests with that header; use HTTPS and rotate its name and value."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/restrict-access-to-load-balancer.html
  - id: role
    text: "The Shield Response Team access role must trust drt.shield.amazonaws.com and have AWSShieldDRTAccessPolicy attached."
    source: https://docs.aws.amazon.com/waf/latest/DDOSAPIReference/API_AssociateDRTRole.html
  - id: owner
    text: "The workload account owner authorizes and contacts the Shield Response Team for that account."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/getting-started-fms-shield.html
  - id: admin
    text: "The Organizations management account creates a Firewall Manager administrator, which becomes a delegated administrator with a defined scope."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/fms-creating-administrators.html
  - id: policies
    text: "A Firewall Manager administrator can create WAF and Shield Advanced policies; automatic remediation applies Shield protection to eligible in-scope resources."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/create-policy.html
  - id: oac-policy
    text: "An S3 bucket policy can grant the CloudFront service principal access only for requests on behalf of a specified distribution."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-permission-to-access-s3
  - id: security-headers
    text: "A CloudFront response headers policy can add security headers to responses, such as HSTS (Strict-Transport-Security), a content security policy and X-Frame-Options."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html#modifying-response-headers
  - id: log-fields
    text: "AWS WAF log fields cover request metadata, headers, labels and the rules that matched; there is no field for the full request body."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-fields.html
diagrams:
  - id: edge-protection
    title: Protect web traffic at the edge and restrict origin access
    width: 1500
    height: 1020
    facts: [oac-policy, security-headers, dns, waf, geo, managed, vendor, rate, approx, testing, challenge, logs, shield, groups, metric, health, proactive, srt, support, oac, sign, website, prefix, failover, methods, timeout, headers, config, alb-header, role, owner, admin, policies]
    groups:
      - { label: Edge locations, x: 240, y: 20, w: 700, h: 400, tone: network }
      - { label: Workload account and Region, x: 960, y: 20, w: 520, h: 760, tone: neutral, icon: group-aws-account }
      - { label: VPC, x: 990, y: 300, w: 460, h: 220, tone: network, icon: virtual-private-cloud }
      - { label: Security account, x: 240, y: 650, w: 520, h: 340, tone: security, icon: group-aws-account }
    nodes:
      - { id: user, label: Users, x: 30, y: 160, w: 150, h: 72, tone: user, icon: res-client }
      - { id: dns, label: Route 53, sub: DNS alias, x: 280, y: 70, w: 150, h: 86, tone: network, icon: route-53 }
      - { id: cdn, label: CloudFront, sub: response headers, x: 510, y: 180, w: 160, h: 86, tone: network, icon: cloudfront }
      - { id: waf, label: AWS WAF, sub: managed rate geo, x: 740, y: 70, w: 160, h: 86, tone: security, icon: waf }
      - { id: challenge, label: Challenge, sub: or block, x: 740, y: 390, w: 160, h: 86, tone: security, icon: waf }
      - { id: s3, label: S3 origin, sub: signed OAC requests, x: 1030, y: 90, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: backup, label: Backup origin, sub: failover, x: 1260, y: 190, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: alb, label: ALB, sub: prefix list and header, x: 1030, y: 360, w: 160, h: 86, tone: network, icon: elastic-load-balancing }
      - { id: role, label: SRT access role, sub: workload account, x: 1260, y: 620, w: 160, h: 86, tone: security, icon: res-identity-access-management-role }
      - { id: shield, label: Shield Advanced, sub: protection groups, x: 780, y: 500, w: 160, h: 86, tone: security, icon: shield }
      - { id: health, label: Route 53 health, sub: detection input, x: 280, y: 500, w: 160, h: 86, tone: network, icon: route-53 }
      - { id: alarm, label: CloudWatch, sub: DDoSDetected alarm, x: 1030, y: 620, w: 160, h: 86, tone: mgmt, icon: cloudwatch }
      - { id: fms, label: Firewall Manager, sub: delegated admin, x: 280, y: 710, w: 170, h: 86, tone: security, icon: firewall-manager }
      - { id: logs, label: WAF logs, sub: S3 Logs or Firehose, x: 530, y: 710, w: 170, h: 86, tone: storage, icon: cloudwatch }
      - { id: srt, label: Shield Response, sub: incident response, x: 800, y: 850, w: 170, h: 86, tone: security, icon: shield }
    edges:
      - { from: fms, to: waf, step: 1 }
      - { from: fms, to: shield, step: 1 }
      - { from: srt, to: role, step: 2 }
      - { from: user, to: dns, step: 3 }
      - { from: dns, to: cdn, step: 3 }
      - { from: cdn, to: waf, step: 4 }
      - { from: waf, to: challenge, step: 5, dashed: true }
      - { from: s3, to: cdn, step: 6 }
      - { from: cdn, to: alb, step: 7 }
      - { from: cdn, to: backup, step: 8, dashed: true }
      - { from: health, to: shield, step: 9 }
      - { from: shield, to: alarm, step: 10 }
      - { from: waf, to: logs, step: 11 }
      - { from: alarm, to: srt, step: 12, dashed: true }
    steps:
      - "The Organizations management account delegates Firewall Manager administration. The security account applies WAF and Shield Advanced policies to in-scope resources, with automatic remediation enabled."
      - "The workload account owner authorizes the Shield Response Team through an IAM role that trusts its service principal and carries the required managed policy."
      - "A Route 53 alias points users to the CloudFront distribution."
      - "The CloudFront web ACL evaluates managed rules, a rate-based rule and a geographic match. A response headers policy adds security headers to viewer responses."
      - "A rate rule can block excess requests. A CAPTCHA or Challenge rule can require a puzzle or background challenge when its token is invalid."
      - "CloudFront signs S3 origin requests with OAC, and the S3 bucket policy grants the CloudFront service principal access for that distribution only."
      - "CloudFront reaches the ALB, whose security group allows only the CloudFront prefix list and whose listener checks the secret origin header."
      - "For a configured primary connection failure, an eligible request can go to the secondary origin."
      - "A Route 53 health check informs Shield Advanced detection for protected resources in a protection group."
      - "Shield Advanced publishes DDoSDetected to CloudWatch, where an alarm signals a possible event."
      - "WAF sends request logs to the selected S3, CloudWatch Logs or Firehose destination."
      - "For a suspected attack, the workload account owner contacts AWS Support, which can escalate to the Shield Response Team."
cards:
  - id: reference-architectures-260
    q: "A security team must centrally apply AWS WAF and Shield Advanced protections to workloads in several accounts. What design fits?"
    a: "Use a delegated AWS Firewall Manager administrator and scoped WAF and Shield Advanced policies with automatic remediation."
    facts: [admin, policies, config]
  - id: reference-architectures-261
    q: "A CloudFront site needs common web exploit filtering and a third-party rule set. What should the AWS WAF web ACL use?"
    a: "Use managed rule groups from AWS and AWS Marketplace sellers."
    facts: [managed, vendor]
  - id: reference-architectures-262
    q: "A CloudFront site is flooded by excessive requests from a source. What AWS WAF rule fits?"
    a: "Use a rate-based rule with a Block action and tune its aggregation and limit."
    facts: [rate]
  - id: reference-architectures-263
    q: "A CloudFront application needs AWS WAF to filter requests by country. What rule fits?"
    a: "Use a geographic match rule in the web ACL."
    facts: [geo]
  - id: reference-architectures-264
    q: "A CloudFront application wants suspicious browsers to prove they are legitimate before proceeding. What AWS WAF actions fit?"
    a: "Use CAPTCHA or Challenge. A valid token allows evaluation to continue."
    facts: [challenge]
  - id: reference-architectures-265
    q: "A CloudFront application needs browser security headers on responses. What should its team configure?"
    a: "Use a CloudFront response headers policy on the cache behavior."
    facts: [headers, security-headers]
  - id: reference-architectures-266
    q: "A CloudFront distribution uses an S3 origin and must prevent public direct reads. What access design fits?"
    a: "Use origin access control with signed requests and a restrictive bucket policy granting the distribution access."
    facts: [oac, sign, oac-policy]
  - id: reference-architectures-267
    q: "An internet-facing ALB behind CloudFront must reject direct access and other CloudFront distributions. What controls fit?"
    a: "Allow only the CloudFront managed prefix list in the ALB security group, and add a secret custom origin header checked by the ALB listener. Use HTTPS and rotate the header."
    facts: [prefix, alb-header]
  - id: reference-architectures-268
    q: "A CloudFront primary origin fails to connect. How can eligible requests reach a backup?"
    a: "Use an origin group with a secondary origin and configure 503 as a failover condition."
    facts: [failover, timeout, methods]
  - id: reference-architectures-269
    q: "A security team wants AWS WAF request records for a CloudFront web ACL. Where can it send them?"
    a: "Send AWS WAF logs to S3, CloudWatch Logs or Data Firehose."
    facts: [logs]
  - id: reference-architectures-270
    q: "A Shield Advanced team wants detection to consider application health and related resources. What should it configure?"
    a: "Associate a Route 53 health check and configure Shield Advanced protection groups."
    facts: [health, groups]
  - id: reference-architectures-271
    q: "A Shield Advanced team needs an alert for a possible DDoS event. Which CloudWatch metric fits?"
    a: "Create a CloudWatch alarm on DDoSDetected for the protected resource. A nonzero value calls for investigation."
    facts: [metric]
  - id: reference-architectures-272
    q: "A workload account wants Shield Response Team help during a DDoS event. How is access granted?"
    a: "The account owner authorizes a role that trusts drt.shield.amazonaws.com and has AWSShieldDRTAccessPolicy. Business or Enterprise Support is required."
    facts: [role, owner, support]
  - id: reference-architectures-273
    q: "A team assumes an AWS WAF rate-based rule enforces an exact per-client quota. Is that correct?"
    a: "No. AWS WAF rate limiting is approximate and can react after a delay."
    trap: true
    facts: [approx]
  - id: reference-architectures-274
    q: "A team uses only the CloudFront managed prefix list to restrict an ALB. Does that identify its own distribution?"
    a: "No. The prefix list identifies CloudFront origin-facing servers. Add a secret custom header checked by the listener and keep it secret."
    trap: true
    facts: [prefix, alb-header]
  - id: reference-architectures-275
    q: "A team expects CloudFront origin failover for a failed POST request. Will it switch to the secondary?"
    a: "No. CloudFront origin failover supports GET, HEAD and OPTIONS, not POST or PUT."
    trap: true
    facts: [methods]
  - id: reference-architectures-276
    q: "A team tries to use CloudFront OAC with an S3 website endpoint. Will it work?"
    a: "No. An S3 website endpoint is a custom origin and does not support OAC."
    trap: true
    facts: [website]
  - id: reference-architectures-498
    q: "Investigators want the complete POST bodies of blocked requests from AWS WAF logs. Will they find them?"
    a: "No. The logs hold request metadata, headers, labels and matched rules, with no field for the full body.\nThe application must record bodies if they are needed."
    trap: true
    facts: [log-fields]
---
Edge protection combines DNS, request filtering and DDoS response with restricted origins. CloudFront receives the web requests, while AWS WAF and Shield Advanced address different parts of the threat.

### How it works

1. The Organizations management account delegates Firewall Manager administration. The administrator scopes WAF and Shield Advanced policies to workload accounts and resources. AWS Config must record the required resources.
2. The workload account owner authorizes the Shield Response Team through a trusted IAM role. Support access requires a qualifying support plan.
3. A Route 53 alias directs users to CloudFront. A response headers policy adds browser security headers.
4. The web ACL evaluates managed rule groups, geographic matches and rate-based rules. CAPTCHA and Challenge can check clients; rate-based rules can block excess requests. Test rules in staging and use Count before enforcement.
5. For S3, use OAC, signed requests and a restrictive bucket policy. For an internet-facing ALB, restrict its security group to the CloudFront managed prefix list and check a secret origin header in its listener. Use HTTPS and rotate the header.
6. An origin group can send eligible requests to a secondary origin after a configured failure. Shield Advanced groups protected resources, uses a Route 53 health check to inform detection and publishes DDoSDetected for a CloudWatch alarm.
7. Send AWS WAF logs to S3, CloudWatch Logs or Firehose. For an incident, the account owner can contact Support for escalation to the Shield Response Team.

| Need | Choice |
|---|---|
| Apply controls across accounts | Firewall Manager delegated administrator with WAF and Shield policies |
| Common exploits or external rule sets | AWS and AWS Marketplace managed rule groups |
| Excess request volume | WAF rate-based rule |
| Filter by country | WAF geographic match |
| Check suspicious clients | CAPTCHA or Challenge |
| Add browser security headers | CloudFront response headers policy |
| Restrict an S3 origin | OAC and a restrictive bucket policy |
| Restrict an internet-facing ALB | CloudFront prefix list and secret origin header checked by the listener |
| Recover from primary origin failure | CloudFront origin group and secondary origin |
| Store request inspection records | WAF logging to S3, CloudWatch Logs or Firehose |
| Inform detection using application health | Route 53 health check and Shield Advanced protection group |
| Alert on possible DDoS | CloudWatch alarm on DDoSDetected |
| Get incident assistance | Shield Response Team with workload account authorization |

### Exam cues

- If the question says apply common edge controls across accounts, think Firewall Manager, because its administrator scopes WAF and Shield policies.
- If the question says stop origin bypass, think OAC for S3 or a prefix list and secret header for an ALB.
- If the question says investigate a DDoS event, think Shield Advanced metrics, WAF logs and the Shield Response Team.

### Remember

- Shield Advanced requires a subscription and explicit resource protection.
- WAF logs: metadata, headers, labels and matched rules, not the full body.
- Rate limiting is approximate. Test and tune rules before enforcement.
- An S3 website endpoint does not support OAC.
- CloudFront origin failover supports GET, HEAD and OPTIONS, not POST or PUT.

> **Trap:** The CloudFront managed prefix list covers CloudFront origin-facing servers. It does not identify your distribution, so use a secret origin header as well.

> **Trap:** A WAF rate-based rule is not an exact request quota.

> **Trap:** CloudFront origin failover does not retry POST or PUT requests against the secondary origin.

> **Trap:** S3 website endpoints cannot use OAC.
