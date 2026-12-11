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
cards:
  - id: waf-041
    q: "A valid request was rejected by an AWS WAF web ACL, and the team must identify which rule stopped it. Which web ACL log fields show the deciding rule and final decision?"
    a: "Check `terminatingRuleId` for the rule (or `Default_Action`) that ended evaluation and `action` for the final decision such as `BLOCK`."
    facts: [log-terminating-fields, log-destinations]
---
Web ACL logs record what AWS WAF decided for each inspected request. An operator reads them to find out why a valid request was blocked or why an attack got through.

### How it works

1. Turn on logging for the web ACL and choose one destination: CloudWatch Logs, an S3 bucket or a Data Firehose delivery stream.
2. Find the request in the logs by time, client IP or URI.
3. Read `action` for the final decision, such as ALLOW or BLOCK.
4. Read `terminatingRuleId` for the rule that stopped evaluation. `Default_Action` there means no rule matched and the web ACL's default action decided.
5. Change that rule, or add a scope-down or exception, then check the logs again.

### Exam cues

- If the question says find which AWS WAF rule blocked a legitimate request, think `terminatingRuleId` and `action` in the web ACL logs, because they record the deciding rule and the decision.
- If the question says the logs show `Default_Action` for a blocked request, think the web ACL default action, because no rule stopped evaluation.

### Remember

- Log destinations: CloudWatch Logs, S3 or Data Firehose.
- Log delivery is best effort; records can be dropped under throttling.

> **Trap:** WAF logs are not a complete audit of every request: delivery is best effort.
