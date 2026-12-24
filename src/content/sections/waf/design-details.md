---
title: "WAF resource scope and visibility"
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
  - id: fraud-detector-closed
    text: "Amazon Fraud Detector, which finds suspicious online activity such as unauthorized payments and fake accounts, has been closed to new customers since November 7, 2025. AWS points to SageMaker, AutoGluon and AWS WAF."
    source: https://docs.aws.amazon.com/frauddetector/latest/ug/what-is-frauddetector.html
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
  - id: waf-057
    q: Can a new customer use Amazon Fraud Detector?
    a: "No. It closed to new customers on November 7, 2025.\nIt found suspicious online activity, such as fraudulent payments. AWS points to SageMaker, AutoGluon and AWS WAF instead."
    trap: true
    facts: [fraud-detector-closed]
revised:
  - date: 2026-12-03
    note: WAF can also protect Elastic Load Balancing for Envoy proxies.
    cards: [waf-001]
---
AWS WAF web ACLs protect supported application resources. The resource type determines whether to use the CloudFront scope or a Regional scope, while logs and metrics show request activity.

### How it works

1. For a CloudFront distribution, create the web ACL and its WAF resources in `us-east-1`.
2. For a Regional resource, create the web ACL and its WAF resources in the same Region as that resource. Supported types include ALB, Elastic Load Balancing for Envoy proxy, API Gateway REST API, AppSync GraphQL API, Cognito user pool, App Runner service, Bedrock AgentCore Gateway and Verified Access instance.
3. Amplify apps need a web ACL in the Global CloudFront Region, not an existing Regional ACL. Network Load Balancers and EC2 instances are not listed as directly supported protected resource types.
4. Send WAF request logs to CloudWatch Logs, an S3 bucket or a Data Firehose delivery stream. WAF also sends web ACL and rule request metrics to CloudWatch under `AWS/WAFV2`, not CloudTrail.
5. To block requests that bypass CloudFront and reach an ALB, CloudFront can add a secret origin header that an ALB WAF rule checks. A Secrets Manager rotation workflow can update both the CloudFront custom origin header and the ALB WAF rule configuration.

### Exam cues

- If the question says a web ACL protects a CloudFront distribution, think `us-east-1`, because CloudFront web ACLs and their WAF resources are created there.
- If the question says a Regional resource needs a web ACL, think the resource's Region, because the ACL and WAF resources must be in that same Region.
- If the question says an Amplify app should use an existing Regional ACL, think the Global CloudFront Region, because Amplify requires that scope.
- If the question says WAF request logs must prove every request was recorded, think best-effort delivery, because throttling may cause records to be dropped.
- If the question says where to send request logs, think CloudWatch Logs, S3 or Data Firehose; if it says where WAF publishes request metrics, think CloudWatch under `AWS/WAFV2`, not CloudTrail.
- If the question says direct requests must not bypass CloudFront to reach an ALB, think a secret origin header checked by the ALB WAF rule, because rotation can update both the header and rule configuration.

### Remember

- CloudFront web ACLs and WAF resources: `us-east-1`.
- Regional web ACLs and WAF resources: the protected resource's Region.
- Amplify: Global CloudFront Region.
- Log destinations: CloudWatch Logs, S3 or Data Firehose. Delivery is best effort.
- WAF request metrics: CloudWatch (`AWS/WAFV2`), not CloudTrail.
- Rotate the CloudFront custom origin header and ALB WAF rule configuration together.

> **Trap:** WAF request logs are best effort, so they may not contain every request.
