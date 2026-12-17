---
title: "PLACEHOLDER waf/design-details"
level: associate
order: 50
facts:
  - id: global
    text: CloudFront web ACLs and their WAF resources are created in us-east-1; a CloudFront-associated
      ACL cannot protect another resource type.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
  - id: regional
    text: Regional WAF resources include ALB, Elastic Load Balancing for Envoy proxy, API Gateway REST
      API, AppSync GraphQL API, Cognito user pool, App Runner service, Bedrock AgentCore Gateway and
      Verified Access instance; Amplify apps require the Global CloudFront Region.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
  - id: amplify
    text: Amplify apps require a web ACL in the Global CloudFront Region rather than an existing
      Regional ACL.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
  - id: unsupported
    text: WAF does not list Network Load Balancers or EC2 instances as directly supported protected
      resource types.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
  - id: same-region
    text: A Regional web ACL and its WAF resources must be in the same Region as the protected regional
      resource.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
  - id: log-destinations
    text: WAF request logs can be sent to CloudWatch Logs, an S3 bucket or a Data Firehose delivery
      stream.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging.html
  - id: origin-header
    text: CloudFront can add a secret origin header that an ALB WAF rule checks to block requests
      bypassing CloudFront.
    source: https://aws.amazon.com/blogs/security/how-to-enhance-amazon-cloudfront-origin-security-with-aws-waf-and-aws-secrets-manager/
  - id: origin-rotation
    text: A Secrets Manager rotation workflow can update both the CloudFront custom origin header and
      the ALB WAF rule configuration.
    source: https://aws.amazon.com/blogs/security/how-to-enhance-amazon-cloudfront-origin-security-with-aws-waf-and-aws-secrets-manager/
  - id: log-best-effort
    text: "AWS WAF delivers request logs on a best-effort basis and may drop records under traffic throttling, so logs might not include every request."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-management.html
  - id: waf-cloudwatch-metrics
    text: "AWS WAF sends web ACL and rule request metrics to Amazon CloudWatch under the AWS/WAFV2 namespace, rather than CloudTrail."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-metrics.html
cards:
  - id: waf-001
    q: Which resource types can AWS WAF protect with a web ACL?
    a: CloudFront, ALB, Elastic Load Balancing for Envoy proxy, API Gateway REST API, AppSync GraphQL
      API, Cognito user pool, App Runner, Bedrock AgentCore Gateway, Verified Access and Amplify.
      Amplify requires the Global CloudFront Region.
    facts:
      - global
      - regional
      - amplify
  - id: waf-003
    q: Can AWS WAF attach directly to an EC2 instance or Network Load Balancer?
    a: No. Put HTTP request inspection on a supported resource, such as an Application Load Balancer or
      CloudFront distribution.
    trap: true
    facts:
      - unsupported
      - regional
      - global
  - id: waf-009
    q: A team needs an AWS WAF web ACL for a CloudFront distribution. Which Region must it use?
    a: us-east-1, also shown as Global (CloudFront). Regional application resources normally need a web
      ACL in their own Region.
    facts:
      - global
      - same-region
  - id: waf-010
    q: Where can a team send AWS WAF web request logs?
    a: CloudWatch Logs, an S3 bucket or a Data Firehose delivery stream.
    facts:
      - log-destinations
  - id: waf-012
    q: A CloudFront distribution sends a secret origin header checked by an ALB WAF rule. What must
      secret rotation update?
    a: Both the CloudFront custom origin header and the ALB WAF rule configuration, so the value
      CloudFront sends is accepted at the origin.
    facts:
      - origin-header
      - origin-rotation
  - id: waf-031
    q: "A compliance team expects AWS WAF request logs to guarantee 100% delivery of every HTTP request. Is that guaranteed?"
    a: "No. AWS WAF log delivery is best effort and may drop records during traffic throttling, because WAF prioritizes application traffic handling."
    trap: true
    facts: [log-best-effort]
  - id: waf-033
    q: "Where does AWS WAF publish request count metrics for allowed, blocked, and counted traffic?"
    a: "Amazon CloudWatch under the `AWS/WAFV2` namespace, rather than AWS CloudTrail."
    facts: [waf-cloudwatch-metrics]
revised:
  - date: 2026-12-03
    note: WAF can also protect Elastic Load Balancing for Envoy proxies.
    cards: [waf-001]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
