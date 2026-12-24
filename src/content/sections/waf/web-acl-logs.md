---
title: Web ACL logs for troubleshooting
level: associate
order: 25
facts:
  - id: log-terminating-fields
    text: "In AWS WAF web ACL logs, terminatingRuleId identifies the rule or Default_Action that stopped evaluation, and action records the final decision such as ALLOW or BLOCK."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-fields.html#logging-fields
  - id: log-destinations
    text: WAF request logs can be sent to CloudWatch Logs, an S3 bucket or a Data Firehose delivery
      stream.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging.html
  - id: log-best-effort
    text: "AWS WAF delivers request logs on a best-effort basis and may drop records under traffic throttling, so logs might not include every request."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-management.html
  - id: log-filter
    text: "AWS WAF log filters keep or drop records by rule action, such as Block, or by a label that a rule added to the request."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-management.html
  - id: log-filter-default
    text: "Without a log filter, AWS WAF logging covers all requests that the web ACL inspects."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-management-configure.html
  - id: log-name-prefix
    text: "The name of a CloudWatch Logs log group for AWS WAF logs must start with aws-waf-logs-."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-cw-logs.html#logging-cw-logs-naming
  - id: log-bucket-prefix
    text: "An S3 bucket for AWS WAF logs also needs a name that starts with aws-waf-logs-. Athena can then query the logs with SQL."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-s3.html
  - id: log-analytics-chain
    text: "AWS WAF can send full logs to a Data Firehose stream that writes them to S3. Athena queries them there, and Amazon QuickSight (now Quick Sight) builds dashboards on the queries."
    source: https://aws.amazon.com/blogs/security/enabling-serverless-security-analytics-using-aws-waf-full-logs/
cards:
  - id: waf-041
    q: "A valid request was rejected by an AWS WAF web ACL, and the team must identify which rule stopped it. Which web ACL log fields show the deciding rule and final decision?"
    a: "Check `terminatingRuleId` for the rule (or `Default_Action`) that ended evaluation and `action` for the final decision such as `BLOCK`."
    facts: [log-terminating-fields, log-destinations]
  - id: waf-044
    q: "A security team pays to store AWS WAF logs of every request but reads only the blocked ones. What should it change?"
    a: "Add a log filter that keeps requests with the Block action and drops the rest.\nThis cuts log volume and does not change which requests are blocked."
    facts: [log-filter, log-filter-default]
  - id: waf-053
    q: "A security team wants dashboards and SQL queries over all AWS WAF requests without servers. Which chain fits?"
    a: "AWS WAF logs through Data Firehose to S3, Athena for queries and Quick Sight for dashboards.\nEvery part is managed, and you pay for the logs, storage and queries you use."
    facts: [log-analytics-chain, log-destinations]
---
Web ACL logs record what AWS WAF decided for each inspected request. An operator reads them to find out why a valid request was blocked or why an attack got through.

### How it works

1. Turn on logging for the web ACL and choose one destination: CloudWatch Logs, an S3 bucket or a Data Firehose delivery stream.
2. Find the log record for the request in question.
3. Read `action` for the final decision, such as ALLOW or BLOCK.
4. Read `terminatingRuleId` for the rule that stopped evaluation. That ID tells you which rule to review.
5. `Default_Action` in that field means no rule ended evaluation, so the web ACL's default action decided.

### Exam cues

- If the question says find which AWS WAF rule blocked a legitimate request, think `terminatingRuleId` and `action` in the web ACL logs, because they record the deciding rule and the decision.
- If the question says the logs show `Default_Action` for a blocked request, think the web ACL default action, because no rule ended evaluation.
- If the question says store only blocked requests, think a log filter on the Block action, because without a filter all requests are logged.

### Remember

- Log destinations: CloudWatch Logs, S3 or Data Firehose.
- Log delivery is best effort; records can be dropped under throttling.
- Log filters use rule actions and labels.
- The names of log groups and S3 buckets for AWS WAF logs start with `aws-waf-logs-`.

> **Trap:** WAF logs are not a complete audit of every request: delivery is best effort.
