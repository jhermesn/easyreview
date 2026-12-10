---
title: Web ACL scope and rule actions
level: associate
order: 10
facts:
  - id: acl
    text: A WAF web access control list (web ACL), also called a protection pack, associates request
      inspection rules with protected resources.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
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
  - id: same-region
    text: A Regional web ACL and its WAF resources must be in the same Region as the protected regional
      resource.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
  - id: unsupported
    text: WAF does not list Network Load Balancers or EC2 instances as directly supported protected
      resource types.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
  - id: association
    text: Each protected resource can have only one web ACL; a web ACL can protect multiple compatible
      resources.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html
  - id: priority
    text: WAF evaluates rules from lowest to highest numeric priority, stopping at a terminating action
      or the end of the rules.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-processing-order.html
  - id: allow-block
    text: Allow and Block terminate web ACL evaluation; Block prevents the protected resource from
      receiving the request.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html
  - id: count
    text: Count records a matching request and continues evaluating later rules.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html
  - id: token
    text: CAPTCHA and Challenge continue evaluation when a valid token is present; otherwise they
      terminate evaluation and request a puzzle or background challenge.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html
  - id: default
    text: If no rule produces a terminating action, WAF applies the web ACL default action.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html
  - id: testing
    text: AWS recommends testing and tuning WAF in staging, then using Count on production traffic
      before enabling enforcement.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing.html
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
  - id: ip-set
    text: An IP set match statement checks the request IP against a list of CIDR ranges; an Allow rule on it with a Block default action restricts access to those ranges.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-ipset-match.html
  - id: size-constraint
    text: "An AWS WAF size constraint statement compares the byte size of a request component, such as the query string or body, with a number you set, without inspecting its contents."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-size-constraint-match.html#waf-rule-statement-type-size-constraint-match
  - id: wcu
    text: "A web ACL (protection pack) can use up to 5,000 WAF capacity units (WCUs), and a rule group can have at most 5,000 WCUs. A rule group's capacity is fixed when it is created."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html
  - id: wcu-pricing
    text: "Under AWS WAF pricing through January 31, 2027, a web ACL's request price includes 1,500 WCUs and each extra 500 WCUs adds a per-request charge. From February 1, 2027, base protection includes up to 2,500 WCUs per web ACL (more through a Service Quotas increase) and the request price no longer depends on WCUs used."
    source: https://aws.amazon.com/waf/pricing/
  - id: request-components
    text: "AWS WAF rule statements can inspect request components such as the HTTP method, a single header or all headers, cookies, the URI path, the query string and the body."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-fields-list.html
  - id: logical-statements
    text: "Logical rule statements combine or negate nested statements with AND, OR and NOT."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statements-logical.html
  - id: log-best-effort
    text: "AWS WAF delivers request logs on a best-effort basis and may drop records under traffic throttling, so logs might not include every request."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-management.html
  - id: log-fields
    text: "In AWS WAF request logs, terminatingRuleId names the rule that ended evaluation and action holds the terminating action (allow, block, CAPTCHA or challenge); rules that only counted show up in nonTerminatingMatchingRules."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-fields.html#logging-fields
  - id: waf-cloudwatch-metrics
    text: "AWS WAF sends web ACL and rule request metrics to Amazon CloudWatch under the AWS/WAFV2 namespace, rather than CloudTrail."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-metrics.html
  - id: oversize-handling
    text: "For an oversized request component, AWS WAF can inspect only the available portion with Continue, treat the request as matching with Match, or skip the statement match with No match."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-oversize-request-components.html
  - id: body-inspection-limits
    text: "AWS WAF body inspection covers the first 8 KB for Application Load Balancer and AppSync. CloudFront, API Gateway, Cognito, App Runner, Verified Access and Bedrock AgentCore Gateway default to 16 KB and support a higher configured limit."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-oversize-request-components.html
  - id: string-match-modes
    text: "AWS WAF string match statements can compare an entire request component, its beginning or ending, a contained string, or a contained word."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-string-match.html#string-match-characteristics
  - id: custom-request-headers
    text: "AWS WAF can insert custom request headers for Allow, Count, CAPTCHA and Challenge actions, adding x-amzn-waf- to each configured header name."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/customizing-the-incoming-request.html
  - id: later-rule-labels
    text: "A matching AWS WAF rule can attach labels that later rules in the same web ACL evaluation inspect; those labels are available only if evaluation continues and do not persist after evaluation ends."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-label-overview.html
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
  - id: waf-004
    q: How does AWS WAF evaluate web ACL rules and choose the final action?
    a: Lowest numeric priority first. Allow and Block terminate; Count continues. CAPTCHA and Challenge
      continue with a valid token and terminate otherwise. If nothing terminates, the default action
      applies.
    facts:
      - priority
      - allow-block
      - count
      - token
      - default
  - id: waf-005
    q: How should a team test a new AWS WAF rule before blocking production requests?
    a: Test and tune in staging, then use Count with production traffic before enforcing. Count allows
      evaluation to continue to later rules.
    facts:
      - testing
      - count
  - id: waf-007
    q: How many AWS WAF web ACLs can protect one resource, and can an ACL protect multiple resources?
    a: A resource can have one web ACL. An ACL can protect multiple compatible resources.
    facts: [association]
  - id: waf-008
    q: A WAF Allow rule runs before a Count rule and both would match the request. Does the Count rule
      record it?
    a: No. Allow terminates evaluation. Put Count first if it must observe requests that the Allow rule
      accepts.
    trap: true
    facts:
      - priority
      - allow-block
      - count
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
  - id: waf-023
    q: A CloudFront distribution must accept requests only from the company's office IP ranges. How with AWS WAF?
    a: An IP set of the CIDR ranges, an Allow rule on that IP set, and Block as the web ACL default action.
    facts: [ip-set]
  - id: waf-024
    q: "A web app must reject requests whose query string is longer than 100 bytes. Which AWS WAF rule statement fits?"
    a: "A size constraint statement on the query string with a greater-than comparison."
    facts: [size-constraint]
  - id: waf-027
    q: "An AWS WAF rule must block requests that have a particular header value AND come from outside one country. How is that built?"
    a: "Nest a header match statement and a negated geo match statement under a logical AND statement."
    facts: [request-components, logical-statements]
  - id: waf-031
    q: "A compliance team expects AWS WAF request logs to guarantee 100% delivery of every HTTP request. Is that guaranteed?"
    a: "No. AWS WAF log delivery is best effort and may drop records during traffic throttling, because WAF prioritizes application traffic handling."
    trap: true
    facts: [log-best-effort]
  - id: waf-032
    q: "Which AWS WAF request log fields identify the rule that stopped evaluation and the final action taken?"
    a: "`terminatingRuleId` names the rule, and `action` records the terminating action (`ALLOW`, `BLOCK`, `CAPTCHA` or `CHALLENGE`). Count matches appear in `nonTerminatingMatchingRules`."
    facts: [log-fields]
  - id: waf-033
    q: "Where does AWS WAF publish request count metrics for allowed, blocked, and counted traffic?"
    a: "Amazon CloudWatch under the `AWS/WAFV2` namespace, rather than AWS CloudTrail."
    facts: [waf-cloudwatch-metrics]
  - id: waf-035
    q: "An AWS WAF rule must block requests when the inspected body exceeds the inspection limit. Which oversize setting and action fit?"
    a: "Match for oversize handling and Block as the rule action. Continue inspects the available portion; No match treats the statement as not matching."
    facts: [oversize-handling]
  - id: waf-036
    q: "Does AWS WAF inspect the same default request body size for an Application Load Balancer and a CloudFront distribution?"
    a: "No. ALB body inspection covers 8 KB; CloudFront defaults to 16 KB and allows an increased inspection limit."
    trap: true
    facts: [body-inspection-limits]
  - id: waf-037
    q: "An AWS WAF rule must match a URI path starting with a particular string. Which statement and comparison fit?"
    a: "A string match statement using Starts with string. Other comparisons include exact, ends with, contains string and contains word."
    facts: [string-match-modes]
  - id: waf-038
    q: "An AWS WAF Count rule should add a classification header to requests that ultimately reach the application. How is the configured header named on the forwarded request?"
    a: "AWS WAF prefixes the configured name with x-amzn-waf-. Allow, Count, CAPTCHA and Challenge support custom request headers."
    facts: [custom-request-headers]
  - id: waf-039
    q: "An AWS WAF Count rule labels suspicious requests so another rule can block them. Where must the label match rule run?"
    a: "Later in the same web ACL evaluation. Labels become available after the first rule runs, and evaluation must continue for the later rule to inspect them."
    facts: [later-rule-labels, count]
diagrams:
  - id: waf-rule-evaluation
    title: Evaluation when no rule terminates
    width: 800
    height: 190
    nodes:
      - id: count
        label: Count match
        icon: waf
        tone: security
        x: 30
        y: 60
        w: 210
        h: 86
      - id: next
        label: Later rules
        icon: waf
        tone: security
        x: 295
        y: 60
        w: 210
        h: 86
      - id: default
        label: Default action
        icon: waf
        tone: security
        x: 560
        y: 60
        w: 210
        h: 86
    edges:
      - from: count
        to: next
        step: 1
      - from: next
        to: default
        step: 2
    steps:
      - Continue evaluation
      - No terminating match
revised:
  - date: 2026-11-23
    note: The web ACL card now covers resource association limits.
    cards: [waf-007]
  - date: 2026-12-03
    note: The 1,500 WCUs included in a web ACL's price apply through January 31, 2027; from February 1, 2027, up to 2,500 WCUs are included with no WCU surcharge.
  - date: 2026-12-03
    note: WAF can also protect Elastic Load Balancing for Envoy proxies.
    cards: [waf-001]
---
AWS WAF filters web requests using a web access control list (web ACL), also called a protection pack. A web ACL contains rules associated with a supported application endpoint. It lets you choose which matching requests to allow, block, count or challenge.

### How it works

1. Associate the web ACL with a supported resource. Each resource can have one web ACL; one ACL can protect multiple compatible resources.
2. Match the scope: create CloudFront WAF resources in `us-east-1`, shown as Global (CloudFront). Regional resources need WAF resources in their own Region. Amplify also requires the Global CloudFront Region.
3. WAF evaluates rules in ascending numeric priority. A terminating action ends evaluation immediately.
4. If no rule terminates evaluation, WAF applies the configured default action. A matching rule can add labels for later rules in the same evaluation; use a non-terminating action such as Count when later rules need those labels.
5. Test in staging and use Count with production traffic before enforcement. Enable logs in CloudWatch Logs, S3 or Data Firehose to inspect requests, matched rules (`terminatingRuleId`, `ruleGroupList`) and the resulting `action`. WAF also publishes request metrics to CloudWatch under `AWS/WAFV2`.

| Action | Effect on evaluation |
|---|---|
| Allow | Accept and stop |
| Block | Reject and stop before the protected resource receives the request |
| Count | Record the match and continue |
| CAPTCHA or Challenge | Continue with a valid verification token; otherwise stop and ask the client to solve a puzzle or background challenge |

A token records client verification. A Regional ACL can protect an ALB, Elastic Load Balancing for Envoy proxy, API Gateway REST API, AppSync GraphQL API, Cognito user pool, App Runner service, Bedrock AgentCore Gateway or Verified Access instance. CloudFront uses a global ACL. NLBs and EC2 instances are not direct WAF attachment targets.

String match statements compare an entire request component, its beginning or ending, a contained string, or a contained word. For request bodies, ALB and AppSync inspection covers the first 8 KB. CloudFront, API Gateway, Cognito, App Runner, Verified Access and Bedrock AgentCore Gateway default to 16 KB and allow a higher configured limit.

For an oversized component, Continue inspects the available portion, Match treats the request as matching, and No match treats the statement as not matching. Combine Match with Block to reject requests whose inspected component is oversized.

Allow, Count, CAPTCHA and Challenge can insert custom request headers. WAF adds `x-amzn-waf-` to their configured names. Labels remain within web ACL evaluation; custom request headers can accompany requests forwarded to the application.

For an ALB origin behind CloudFront, an origin is the backend serving CloudFront's requests. CloudFront can add a secret header that the ALB's WAF rule requires. Rotate the CloudFront header and the ALB rule together so direct requests without the secret remain blocked.

### Exam cues

- If the question says Count metrics miss requests accepted by an earlier Allow rule, think priority order, because Allow ends evaluation before Count can run.
- If the question says protect CloudFront with a Regional ACL, think a global ACL created in `us-east-1`, because a Regional ACL has the wrong scope.
- If the question says audit matching web requests centrally, think WAF logging, because logs can go to CloudWatch Logs, S3 or Firehose and record `terminatingRuleId` and `action`.
- If the question says monitor allowed or blocked WAF request counts, think CloudWatch metrics (`AWS/WAFV2`), because WAF publishes request metrics to CloudWatch rather than CloudTrail.
- If the question says rotate an origin validation secret, think both CloudFront and the ALB WAF rule, because the sent and accepted values must stay aligned.
- If the question says block requests with bodies beyond the inspection limit, think Match oversize handling with Block, because Continue inspects only the available portion.
- If the question says reuse an earlier rule's classification, think labels and a later label match rule, because labels become available after the first rule evaluates.
- If the question says block countries or SQL injection, think AWS WAF, because it has geo match and SQL injection rule statements.

### Remember

- Lowest numeric priority runs first.
- Each resource has at most one web ACL.
- Allow and Block stop evaluation. Count continues.
- CAPTCHA and Challenge depend on token validity.
- Body inspection: 8 KB for ALB and AppSync; 16 KB by default for the listed configurable services.
- Custom request headers receive the `x-amzn-waf-` prefix. Labels last only for the current web ACL evaluation.
- WAF logs can go to CloudWatch Logs, S3 or Data Firehose; delivery is best effort and may drop records under throttling.
- WAF publishes request metrics to CloudWatch (`AWS/WAFV2`), not CloudTrail.
- Examples of inspectable parts: method, headers, cookies, URI path, query string, body. AND, OR and NOT combine statements.

> **Trap:** Count does not guarantee that a request reaches the application. A later rule or the default action can still block it.
